import { defineConfig } from 'vite'
import { campaigns } from './src/campaigns.js'
import { render } from './src/render.js'

const { SITE_URL, VERCEL_ENV, VERCEL_PROJECT_PRODUCTION_URL, VERCEL_URL } = process.env
const domain = VERCEL_ENV === 'production' ? VERCEL_PROJECT_PRODUCTION_URL || VERCEL_URL : VERCEL_URL
const origin = SITE_URL ? new URL(SITE_URL).origin : domain ? new URL('https://' + domain).origin : ''

// Match the directory URLs served by Vercel, including campaign query strings.
function routeCampaigns(server) {
  server.middlewares.use((req, res, next) => {
    const [path] = req.url.split('?')
    if (!campaigns.some((item) => path === '/' + item.slug)) return next()
    res.writeHead(308, { Location: path + '/' + req.url.slice(path.length) }).end()
  })
}

// Use the same markup in development and in all eleven static entry points.
// The browser only downloads the behavior for HTML that's already readable.
export default defineConfig({
  build: { target: 'es2020', assetsInlineLimit: 0 },
  plugins: [
    {
      name: 'codem-pages',
      enforce: 'post',
      configureServer: routeCampaigns,
      configurePreviewServer: routeCampaigns,
      transformIndexHtml(html, ctx) {
        if (ctx.server) {
          const path = (ctx.originalUrl || ctx.path).split(/[?#]/)[0].split('/')[1]
          return render(
            html,
            campaigns.find((item) => item.slug === path),
          )
        }
      },
      generateBundle(_, bundle) {
        const page = bundle['index.html']
        const template = page.source.toString()
        page.source = render(template, null, origin)
        if (origin) {
          const urls = ['/'].concat(campaigns.map((item) => '/' + item.slug + '/'))
          this.emitFile({
            type: 'asset',
            fileName: 'sitemap.xml',
            source:
              '<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">' +
              urls.map((u) => '<url><loc>' + origin + u + '</loc></url>').join('\n') +
              '</urlset>',
          })
        }
        for (const item of campaigns) {
          this.emitFile({
            type: 'asset',
            fileName: item.slug + '/index.html',
            source: render(template, item, origin),
          })
        }
      },
    },
  ],
})
