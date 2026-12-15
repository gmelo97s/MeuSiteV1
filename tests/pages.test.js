import { test } from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync, statSync, readdirSync } from 'node:fs'
import { join } from 'node:path'
import { campaigns } from '../src/campaigns.js'
import { phone } from '../src/brand.js'

const html = (slug = '') => readFileSync(join('dist', slug, 'index.html'), 'utf8')
const home = html()
const routes = [null, ...campaigns]

test('os dez segmentos têm marcas, cores e textos próprios', () => {
  assert.equal(campaigns.length, 10)
  for (const key of ['slug', 'label', 'brand', 'color', 'headline', 'lead', 'result', 'product']) {
    assert.equal(new Set(campaigns.map((c) => c[key])).size, 10, key)
  }
  for (const c of campaigns) {
    assert.match(c.slug, /^[a-z0-9-]+$/)
    for (const key of ['asks', 'benefits', 'features', 'options']) assert.equal(c[key].length, 3, c.slug + key)
    assert.equal(c.faq.length, 2)
    assert.ok(c.result.includes('{opcao}'))
    assert.ok(statSync(join('dist/art', c.slug + '.webp')).size > 0)
  }
})

for (const c of routes) {
  test(`/${c ? c.slug + '/' : ''} tem conteúdo, ações e arquivos locais válidos`, () => {
    const page = html(c?.slug)
    assert.equal(page.match(/<h1[ >]/g)?.length, 1)
    assert.ok(page.includes('<meta name="description"'))
    assert.ok(page.includes(`https://wa.me/${phone}`))
    assert.ok(page.includes('data-brief'))
    assert.ok(page.includes('class="dock"'))
    assert.doesNotMatch(page, /<!--codem-|\bundefined\b|NaN/)
    const ids = [...page.matchAll(/ id="(.*?)"/g)].map((m) => m[1])
    assert.equal(new Set(ids).size, ids.length)
    for (const [, id] of page.matchAll(/href="#([^"]+)"/g)) assert.ok(ids.includes(id), id)
    for (const [, file] of page.matchAll(/(?:src|href)="(\/[^"]+)"/g)) {
      const [path, anchor] = file.split('#')
      assert.ok(statSync(join('dist', path)).size > 0, path)
      if (anchor) assert.ok(html(path).includes(`id="${anchor}"`), file)
    }
    for (const section of ['antes-depois', 'conceitos', 'incluso', 'planos', 'como-funciona', 'segmentos', 'duvidas']) {
      assert.ok(ids.includes(section), section)
    }
    if (!c) return
    assert.ok(page.includes(`data-campaign="${c.slug}" data-label="${c.label}"`))
    const headline = page.match(/<h1 id="titulo">(.*?)<\/h1>/s)?.[1].replace(/<[^>]+>/g, '')
    assert.equal(headline.replace(/\s+/g, ' ').trim(), c.headline.replace(/<[^>]+>/g, ''))
    assert.ok(page.includes(c.faq[0]) && page.includes(c.faq[1]))
    assert.ok(page.includes('id="demo"'))
    assert.equal(page.match(/name="demo-option"/g)?.length, 3)
    c.options.forEach((option) => assert.ok(page.includes(`value="${option}"`)))
  })
}

test('nenhum case real aparece: só conceitos com marcas fictícias', () => {
  for (const c of routes) {
    const page = html(c?.slug)
    assert.doesNotMatch(page, /Mitte|Acqua|Zoob[oó]tica|Bolsa (&amp;|&) Verso|Fortunata|Outs Pub|Botanikafe|Mamadi/i)
    assert.doesNotMatch(page, /\/media\/|\.mp4|\.glb/)
    assert.ok(page.includes('marca fictícia'))
    assert.equal(page.match(/class="concept"/g)?.length, 10)
    assert.ok(page.includes('Nenhum deles é cliente'))
    assert.ok(page.includes('Os projetos mostrados aqui são clientes da Codem?'))
  }
  assert.ok(!readdirSync('dist').includes('media'))
})

test('cada rota tem sua própria imagem de compartilhamento', () => {
  for (const item of routes) {
    const cover = '/art/social/' + (item?.slug || 'codem') + '.jpg'
    const og = html(item?.slug).match(/property="og:image" content="([^"]+)"/)?.[1]
    assert.ok(og?.endsWith(cover))
    assert.ok(statSync(join('dist', cover)).size > 0)
  }
})

test('a busca reconhece os dez ramos e evita confundir bares e barbearias', async () => {
  const { findSegment } = await import('../src/search.js')
  const rows = [
    ['PIZZARIA', 'restaurantes'],
    ['bar', 'bares'],
    ['moda', 'lojas'],
    ['Barbearia', 'beleza'],
    ['salão', 'beleza'],
    ['dentista', 'clinicas'],
    ['academia', 'academias'],
    ['natação', 'escolas'],
    ['pet shop', 'pet-shops'],
    ['imóveis', 'imobiliarias'],
    ['fotógrafo', 'servicos'],
    ['', ''],
    ['aeroporto', ''],
  ]
  for (const [term, slug] of rows) assert.equal(findSegment(term) || '', slug, term)
  campaigns.forEach((c) => assert.equal(findSegment(c.label), c.slug))
  for (const c of routes) assert.equal(html(c?.slug).match(/class="segment[ "]/g)?.length, 10)
})

test('assinar ou comprar, com o plano de R$ 90 em destaque, os outros planos e a parceria ficam disponíveis nas onze rotas', () => {
  for (const c of routes) {
    const page = html(c?.slug)
    for (const marker of [
      'id="planos"',
      'href="#planos"',
      'class="partner-link"',
      'id="parceiros"',
      'data-plan="compra"',
      'data-plan="essencial"',
      'data-plan="profissional"',
      'data-plan="completo"',
      'R$</small> 90</strong> <span class="unit">por mês',
      'R$</small> 190</strong> <span class="unit">por mês',
      'R$</small> 490</strong> <span class="unit">por mês',
      'R$</small> 800</strong>',
      'prévia grátis em até 24 horas',
      'sem taxa de criação',
      'Assinar ou <span>comprar</span>',
      'class="offer offer-assinar"',
    ]) {
      assert.ok(page.includes(marker), (c?.slug || 'home') + ' ' + marker)
    }
    assert.doesNotMatch(page, /Sem mensalidade da Codem|Codem não cobra mensalidade|fidelidade|R\$ 89\b/i)
  }
})
