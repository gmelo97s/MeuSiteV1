import { defineConfig } from 'vite'
import { ramos } from './src/dados/ramos.js'
import { corpo, cabeca } from './src/pagina/render.js'

const { SITE_URL, VERCEL_ENV, VERCEL_PROJECT_PRODUCTION_URL, VERCEL_URL } = process.env
const dominio = VERCEL_ENV === 'production' ? VERCEL_PROJECT_PRODUCTION_URL || VERCEL_URL : VERCEL_URL
const origem = SITE_URL ? new URL(SITE_URL).origin : dominio ? 'https://' + dominio : ''
const montar = (html, slug) => html.replace('<!--cabeca-->', () => cabeca(slug, origem)).replace('<!--corpo-->', () => corpo(slug)).replace('<html lang="pt-BR">', slug ? `<html lang="pt-BR" data-ramo="${slug}">` : '<html lang="pt-BR">')

// Uma página inicial e dez páginas de ramo, para os anúncios. Todas saem prontas em HTML.
function barra(servidor) {
  servidor.middlewares.use((req, res, proximo) => {
    const [caminho, resto = ''] = req.url.split(/(?=\?)/)
    if (!ramos.some((r) => caminho === '/' + r.slug)) return proximo()
    res.writeHead(308, { Location: caminho + '/' + resto }).end()
  })
}

export default defineConfig({
  build: { target: 'es2020', assetsInlineLimit: 0, cssCodeSplit: false },
  plugins: [
    {
      name: 'codem-paginas',
      enforce: 'post',
      configureServer: barra,
      configurePreviewServer: barra,
      transformIndexHtml(html, ctx) {
        if (!ctx.server) return
        const slug = (ctx.originalUrl || ctx.path).split(/[?#]/)[0].split('/')[1]
        return montar(html, ramos.some((r) => r.slug === slug) ? slug : undefined)
      },
      generateBundle(_, pacote) {
        const pagina = pacote['index.html']
        let modelo = pagina.source.toString()
        // o estilo vai dentro da página: a primeira tela não espera outro arquivo
        for (const nome of Object.keys(pacote).filter((n) => n.endsWith('.css'))) {
          const folha = pacote[nome].source.toString().trim()
          modelo = modelo.replace(new RegExp(`<link rel="stylesheet"[^>]*${nome.split('/').pop()}"[^>]*>`), () => `<style>${folha}</style>`)
          if (modelo.includes(folha)) delete pacote[nome]
        }
        pagina.source = montar(modelo)
        for (const r of ramos) this.emitFile({ type: 'asset', fileName: r.slug + '/index.html', source: montar(modelo, r.slug) })
        if (!origem) return
        const urls = ['/'].concat(ramos.map((r) => '/' + r.slug + '/'))
        this.emitFile({ type: 'asset', fileName: 'sitemap.xml', source: '<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">' + urls.map((u) => `<url><loc>${origem}${u}</loc></url>`).join('') + '</urlset>\n' })
        this.emitFile({ type: 'asset', fileName: 'robots.txt', source: `User-agent: *\nAllow: /\nSitemap: ${origem}/sitemap.xml\n` })
      },
    },
  ],
})
