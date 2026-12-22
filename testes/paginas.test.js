import test from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync, existsSync } from 'node:fs'
import { ramos, adivinhar, endereco } from '../src/dados/ramos.js'
import { precos, telefone } from '../src/dados/precos.js'
import { perguntas } from '../src/dados/perguntas.js'

const raiz = new URL('../dist/', import.meta.url)
const ler = (p) => readFileSync(new URL(p, raiz), 'utf8')
const paginas = ['index.html', ...ramos.map((r) => r.slug + '/index.html')]

test('as onze páginas saem prontas, cada uma com o próprio título e descrição', () => {
  const titulos = new Set()
  const descricoes = new Set()
  for (const p of paginas) {
    const h = ler(p)
    assert.equal(h.match(/<h1[ >]/g).length, 1, p)
    titulos.add(h.match(/<title>(.*?)<\/title>/)[1])
    const d = h.match(/name="description" content="(.*?)"/)[1]
    assert.ok(d.length > 60 && d.length <= 165, `${p}: descrição com ${d.length}`)
    descricoes.add(d)
    assert.ok(!/<!--(cabeca|corpo)-->|undefined|\[object/.test(h), p)
  }
  assert.equal(titulos.size, 11)
  assert.equal(descricoes.size, 11)
})

test('todo arquivo citado existe', () => {
  const faltam = new Set()
  const js = ler(ler('index.html').match(/src="\/(assets\/index-[^"]+\.js)"/)[1])
  for (const t of [...paginas.map(ler), js])
    for (const [, a] of t.matchAll(/["'`( ](\/(?:fotos|ramos|telas|marca|fontes|assets)\/[\w./-]+\.\w+)/g)) if (!existsSync(new URL('.' + a, raiz))) faltam.add(a)
  assert.deepEqual([...faltam], [])
})

test('preço e telefone são os mesmos na página, nas respostas e na mensagem', () => {
  const h = ler('index.html')
  assert.ok(h.includes(`R$ ${precos.mes} por mês`))
  assert.ok(h.includes(`A partir de R$ ${precos.compra}, uma vez só`))
  assert.ok(perguntas.some(([, r]) => r.includes(`R$ ${precos.compra}`) && r.includes(`R$ ${precos.mes}`)))
  const zaps = [...h.matchAll(/wa\.me\/(\d+)/g)].map((m) => m[1])
  assert.ok(zaps.length > 5 && zaps.every((n) => n === telefone))
  assert.ok(Number(precos.mes) / 30 < 3, 'a frase "menos de R$ 3 por dia" deixou de valer')
})

test('sem emoji', () => {
  for (const p of paginas) assert.ok(!/\p{Extended_Pictographic}/u.test(ler(p)), p)
})

test('o nome diz o ramo e vira endereço', () => {
  const casos = {
    'Barbearia do Zé': 'beleza', 'Padaria Santa Rita': 'restaurantes', 'Clínica Sorriso': 'clinicas', 'CrossFit Centro': 'academias', 'Pet da Ana': 'pet-shops', 'Oficina São Jorge': 'servicos', 'Colégio Alfa': 'escolas', 'Boteco do Léo': 'bares', 'Lima Imóveis': 'imobiliarias', 'Loja da Bia': 'lojas',
  }
  for (const [n, r] of Object.entries(casos)) assert.equal(adivinhar(n), r, n)
  assert.equal(adivinhar('Aline Duarte'), undefined)
  assert.equal(endereco('Pão & Café São João'), 'paoecafesaojoao')
})
