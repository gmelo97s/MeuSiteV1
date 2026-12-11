import { test } from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync, statSync } from 'node:fs'
import { join } from 'node:path'
import { campaigns } from '../src/campaigns.js'
import { phone } from '../src/brand.js'

const html = (slug = '') => readFileSync(join('dist', slug, 'index.html'), 'utf8')
const home = html()

test('a página inicial apresenta as dez campanhas', () => {
  assert.equal(campaigns.length, 10)
  for (const key of ['slug', 'label', 'headline', 'lead', 'story', 'result']) {
    assert.equal(new Set(campaigns.map((c) => c[key])).size, 10, key)
  }
  assert.ok(home.includes('id="a-noite"'))
  assert.ok(home.includes('data-code'))
  for (const { slug } of campaigns) {
    assert.match(slug, /^[a-z0-9-]+$/)
    assert.ok(home.includes(`class="poster" href="/${slug}/"`))
  }
})

for (const c of [null, ...campaigns]) {
  test(`/${c ? c.slug + '/' : ''} tem conteúdo, ações e arquivos locais válidos`, () => {
    const page = html(c?.slug)
    assert.equal(page.match(/<h1[ >]/g)?.length, 1)
    assert.ok(page.includes('<meta name="description"'))
    assert.ok(page.includes(`https://wa.me/${phone}?`))
    assert.ok(page.includes('data-brief'))
    assert.equal(page.match(/class="project"/g)?.length, 5)
    assert.doesNotMatch(page, /<!--codem-|\bundefined\b/)
    const ids = [...page.matchAll(/ id="(.*?)"/g)].map((m) => m[1])
    assert.equal(new Set(ids).size, ids.length)
    for (const [, id] of page.matchAll(/href="#([^"]+)"/g)) assert.ok(ids.includes(id), id)
    for (const [, file] of page.matchAll(/(?:src|href|poster)="(\/[^"]+)"/g)) {
      assert.ok(statSync(join('dist', file)).size > 0, file)
    }
    for (const [, base] of page.matchAll(/data-file="(.*?)"/g)) {
      for (const end of ['.mp4', '-s.mp4']) {
        assert.ok(statSync(join('dist', 'media', base + end)).size > 0, base + end)
      }
    }
    if (!c) return
    assert.ok(page.includes(`data-campaign="${c.slug}" data-label="${c.label}"`))
    assert.ok(page.includes(c.headline.slice(0, -1)))
    assert.ok(page.includes(c.faq[0]) && page.includes(c.faq[1]))
    assert.equal(c.steps.length, 3)
    assert.equal(c.options.length, 3)
    assert.ok(c.result.includes('{opcao}'))
    assert.ok(page.includes(`id="case-${c.project}"`))
    c.options.forEach((option) => assert.ok(page.includes(option)))
  })
}

test('cada rota tem sua própria imagem de compartilhamento', () => {
  for (const item of [null, ...campaigns]) {
    const cover = '/art/social/' + (item?.slug || 'codem') + '.jpg'
    const page = html(item?.slug)
    const og = page.match(/property="og:image" content="([^"]+)"/)?.[1]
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
})

test('o celular tem abas, textos e demonstrações próprios', () => {
  assert.equal(new Set(campaigns.map((c) => c.mobile.title)).size, campaigns.length)
  for (const c of [null, ...campaigns]) {
    const page = html(c?.slug)
    for (const tab of ['inicio', 'projetos', 'solucoes']) {
      assert.ok(page.includes(`data-tab="${tab}"`))
    }
    assert.ok(page.includes('class="dock"'))
    if (!c) continue
    assert.notEqual(c.mobile.title, c.headline)
    assert.ok(page.includes(c.mobile.title.slice(0, -1)))
    assert.ok(page.includes(c.mobile.action))
    assert.equal(c.mobile.chapters.length, 3)
    assert.ok(page.includes('Marca fictícia'))
  }
})
