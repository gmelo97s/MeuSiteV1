import { test } from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync, readdirSync, statSync } from 'node:fs'
import { join } from 'node:path'
import { campaigns } from '../src/campaigns.js'
import { phone } from '../src/brand.js'
import { prices } from '../src/prices.js'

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
      const [path, anchor] = file.split('#')
      assert.ok(statSync(join('dist', path)).size > 0, path)
      if (anchor) assert.ok(html(path).includes(`id="${anchor}"`), file)
    }
    for (const [, base] of page.matchAll(/data-file="(.*?)"/g)) {
      for (const end of ['.mp4', '-s.mp4']) {
        assert.ok(statSync(join('dist', 'media', base + end)).size > 0, base + end)
      }
    }
    if (!c) return
    assert.ok(page.includes(`data-campaign="${c.slug}" data-label="${c.label}"`))
    const headline = page.match(/<h1>(.*?)<\/h1>/s)?.[1].replace(/<[^>]+>/g, '')
    assert.equal(headline, c.headline + c.mobile.title)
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

test('a abertura fica na home, antes das duas conversas e da simulação de pedido', () => {
  assert.match(home, /id="prelude"/)
  assert.match(home, /data-replay/)
  const ids = ['a-noite', 'vitrine', 'pedido', 'projetos']
  const positions = ids.map((id) => home.indexOf(`id="${id}"`))
  assert.ok(positions.every((p, i) => p > 0 && (!i || p > positions[i - 1])))
  assert.equal(home.match(/class="night-message"/g)?.length, 2)
  assert.equal(home.match(/name="cor-lua"/g)?.length, 3)
  for (const { slug } of campaigns) {
    assert.ok(home.includes(`data-example="${slug}"`))
    assert.equal(home.split(`name="choice-${slug}"`).length, 4)
    assert.doesNotMatch(html(slug), /id="prelude"|data-replay/)
  }
})

test('nove segmentos têm três imagens, opções e identidade próprias', () => {
  const titles = new Set()
  for (const { slug, brand } of campaigns) {
    if (slug === 'restaurantes') continue
    const page = html(slug)
    titles.add(page.match(/<h2 id="peek-title">(.*?)<\/h2>/)?.[1])
    assert.ok(page.includes('id="por-dentro"'))
    assert.equal(page.match(/class="album-page"/g)?.length, 3)
    assert.equal(page.match(/name="explore"/g)?.length, 3)
    assert.ok(page.includes(`</svg>${brand}</b>`))
    for (const number of [1, 2]) assert.ok(page.includes(`/art/detalhes/${slug}-${number}.webp`))
  }
  assert.equal(titles.size, 9)
  assert.ok(!titles.has(undefined))
})

test('o cardápio oferece busca por voz e texto, pedido de exemplo e pizza 3D sob demanda', () => {
  const page = html('restaurantes')
  for (const marker of [
    'href="#cardapio"',
    'id="br-query"',
    'class="br-mic"',
    'data-pizza',
    'class="br-order"',
  ]) {
    assert.ok(page.includes(marker), marker)
  }
  assert.doesNotMatch(page, /model-viewer.*\.js|\.glb"/)
  const file = readFileSync('dist/models/margherita.glb')
  assert.equal(file.toString('ascii', 0, 4), 'glTF')
  assert.equal(file.readUInt32LE(4), 2)
  assert.equal(file.readUInt32LE(8), file.length)
  const gltf = JSON.parse(file.toString('utf8', 20, 20 + file.readUInt32LE(12)))
  assert.ok(gltf.meshes.length)
  assert.ok(gltf.images.length)
  assert.ok(gltf.images.every((image) => !image.uri))
})

test('a compra, a assinatura e a parceria ficam disponíveis nas onze rotas', () => {
  for (const slug of ['', ...campaigns.map((c) => c.slug)]) {
    const page = html(slug)
    for (const marker of [
      'id="planos"',
      'href="#planos"',
      'class="partner-link"',
      'id="parceiros"',
      'data-plan="compra"',
      'data-plan="assinatura"',
      'R$ ' + prices.compra,
      'R$ ' + prices.assinatura + ' por mês',
      'prévia grátis em até 24 horas',
      'sem taxa de criação',
    ]) {
      assert.ok(page.includes(marker), slug + ' ' + marker)
    }
    assert.doesNotMatch(
      page,
      /Sem mensalidade da Codem|Codem não cobra mensalidade|mensalidade de manutenção/i,
    )
    assert.ok(!page.includes('horizonte.webp'))
  }
  assert.ok(home.includes('/art/astronauta-luz.webp'))
})

test('o preço mora em um arquivo só', () => {
  for (const file of readdirSync('src')) {
    if (!file.endsWith('.js') || file === 'prices.js') continue
    const source = readFileSync(join('src', file), 'utf8')
    for (const value of Object.values(prices)) {
      assert.doesNotMatch(source, new RegExp('R\\$(&nbsp;|\\s)?' + value + '\\b(?! ?px)'), file)
    }
  }
})

test('a página inicial provoca, responde às objeções e mostra os projetos no caminho', () => {
  assert.match(home.replace(/<[^>]+>/g, ''), /Você acha que não precisa de um site\.\.\./)
  assert.match(home, /class="rival found" aria-hidden="true"/)
  const doubts = [...home.matchAll(/class="doubt" aria-pressed="(?:true|false)" aria-describedby="(.*?)"/g)]
  assert.equal(doubts.length, 6)
  for (const [, id] of doubts) assert.ok(home.includes(`id="${id}"`), id)
  const ids = ['pedido', 'objecoes', 'projetos', 'solucoes', 'como-funciona', 'planos', 'duvidas']
  const positions = ids.map((id) => home.indexOf(`id="${id}"`))
  assert.ok(positions.every((p, i) => p > 0 && (!i || p > positions[i - 1])))
  for (const { slug } of campaigns) assert.doesNotMatch(html(slug), /id="objecoes"|class="rival/)
})

test('os textos falam com leigo e as marcas de exemplo são identificadas', () => {
  assert.ok(home.includes('A Alva é uma marca inventada para este exemplo.'))
  for (const slug of ['', ...campaigns.map((c) => c.slug)]) {
    const page = html(slug)
    assert.doesNotMatch(page, /showreel\b(?! da Codem)|Som off|>Soluções|site da Codem para a/i, slug)
    assert.doesNotMatch(page, /class="step-nav"|class="poster-number"/, slug)
  }
})
