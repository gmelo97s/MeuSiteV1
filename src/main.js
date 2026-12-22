import { animado, gsap, ScrollTrigger, $, $$, toque } from './util/motor.js'
import { historia } from './cenas/historia.js'
import { abertura } from './cenas/abertura.js'
import { dados } from './cenas/dados.js'
import { parede, provas, comparar } from './cenas/projetos.js'
import { passos } from './cenas/passos.js'
import { pilulas, preco } from './cenas/ramos.js'
import { perguntas } from './cenas/perguntas.js'
import { fim, rodape } from './cenas/fim.js'
import { nomear, pedido } from './cenas/janelas.js'
import { atual, mudar, ouvir } from './util/estado.js'
import { adivinhar, endereco, porSlug } from './dados/ramos.js'

window.codemPronto = true
const raiz = document.documentElement
const h = animado ? historia() : null

// ---------- Link de prospecção ----------
// /?nome=Barbearia+do+Zé abre a página já contando a história daquele negócio.
// Quando o nome não diz o ramo, use a página do ramo: /restaurantes/?nome=Cantinho+da+Vó
const consulta = new URLSearchParams(location.search)
const convidado = (consulta.get('nome') || '').trim().replace(/\s+/g, ' ').slice(0, 40)
if (endereco(convidado)) {
  const pedido = porSlug(consulta.get('ramo')) ? consulta.get('ramo') : raiz.dataset.ramo
  mudar({ nome: convidado, ramo: pedido || adivinhar(convidado) || 'servicos' })
}

// ---------- Janelas: escrever o nome e pedir a prévia ----------
pedido()
nomear(() => {
  // o foco acompanha a pessoa: sai da janela e chega no título da conversa
  const chegou = () => $('.legenda').focus({ preventScroll: true })
  if (document.activeElement) document.activeElement.blur()
  if (!animado) {
    $('.conversa').scrollIntoView()
    return chegou()
  }
  // espera a janela fechar e leva até a conversa, já com o nome novo
  setTimeout(() => {
    const de = { y: scrollY }
    gsap.to(de, { y: h.irPara(1.98), duration: 3.4, delay: 0.75, ease: 'power1.inOut', onUpdate: () => scrollTo(0, de.y), onComplete: chegou })
    const parar = () => gsap.killTweensOf(de)
    for (const e of ['wheel', 'touchstart', 'keydown']) addEventListener(e, parar, { once: true, passive: true })
  }, 60)
})

// ---------- Ordem de chegada ----------
// Primeiro a abertura, sozinha. Depois a história. O resto entra em fatias, quando o aparelho está livre.
const rever = () => {
  scrollTo(0, 0)
  requestAnimationFrame(() => abertura(h, { agora: true }).fim.then(() => (h.montar(), h.texto.comecar())))
}
const resto = animado
  ? [dados, parede, provas, comparar, passos, pilulas, preco, perguntas, fim, () => rodape(rever), puxar]
  : [provas, comparar, pilulas, preco, perguntas, fim, () => rodape(rever), () => import('./cenas/parado.js').then((m) => m.parado(atual, ouvir))]
const livre = window.requestIdleCallback ? (f) => requestIdleCallback(f, { timeout: 300 }) : (f) => setTimeout(f, 24)
let pronto
const tudoPronto = new Promise((ok) => (pronto = ok))
function fila() {
  // quem chegou no meio da página, por um link ou ao recarregar, não espera
  const ja = !animado || location.hash || scrollY > innerHeight * 0.6
  do {
    const f = resto.shift()
    if (!f) return pronto()
    f()
  } while (ja)
  livre(fila)
}

let abrindo
if (animado) {
  const letra = document.fonts ? document.fonts.ready : Promise.resolve()
  const a = abertura(h)
  abrindo = a.tl
  letra.then(h.medir)
  Promise.all([a.fim, letra]).then(() => {
    h.montar()
    h.texto.comecar()
    fila()
  })
} else fila()

// ---------- Topo: cor e presença ----------
const secoes = $$('[data-tema]')
const cor = $('meta[name=theme-color]')
let marcado = 0
function tema() {
  if (marcado) return
  marcado = requestAnimationFrame(() => {
    marcado = 0
    let t = 'claro'
    for (const s of secoes) {
      const r = s.getBoundingClientRect()
      if (r.top <= 38 && r.bottom > 38) t = s.classList.contains('historia') ? raiz.dataset.historia || 'claro' : s.dataset.tema
    }
    if (raiz.dataset.topo === t) return
    raiz.dataset.topo = t
    cor.content = t === 'escuro' ? '#000000' : '#ffffff'
  })
}
// nas telas de rolagem comum, some ao descer e volta ao subir
let ultimo = scrollY
const comum = ['.projetos', '.comparar', '.ramos', '.preco', '.perguntas', '.rodape'].map((s) => $(s))
const planos = $('.preco-par')
const presas = ['.historia', '.dados', '.passos', '.fim'].map((s) => $(s))
function presenca() {
  const y = scrollY
  const d = y - ultimo
  if (Math.abs(d) < 6) return
  ultimo = y
  const nele =
    comum.some((s) => { const r = s.getBoundingClientRect(); return r.top < 30 && r.bottom > 64 }) ||
    (animado && presas.some((s) => { const r = s.getBoundingClientRect(); return r.bottom < innerHeight - 8 && r.bottom > 30 }))
  const cartoes = planos.getBoundingClientRect()
  const novo = !nele ? '' : d < 0 ? 'sobe' : cartoes.top < innerHeight * 0.55 && cartoes.bottom > 90 ? 'some' : 'desce'
  if (!novo) delete raiz.dataset.rola
  else if (raiz.dataset.rola !== novo) raiz.dataset.rola = novo
}
addEventListener('scroll', () => (tema(), presenca()), { passive: true })
document.addEventListener('tema', tema)
tema()

// ---------- Botão que puxa para o ponteiro, só no computador ----------
function puxar() {
  if (toque) return
  $$('.botao.grande, .plano .botao, .elo-caixa').forEach((b) => {
    const alvo = $('i', b)
    if (!alvo) return
    const x = gsap.quickTo(alvo, 'x', { duration: 0.5, ease: 'power3' })
    const y = gsap.quickTo(alvo, 'y', { duration: 0.5, ease: 'power3' })
    b.addEventListener('pointermove', (e) => {
      const r = alvo.getBoundingClientRect()
      x((e.clientX - (r.left + r.width / 2)) * 0.22)
      y((e.clientY - (r.top + r.height / 2)) * 0.3)
    })
    b.addEventListener('pointerleave', () => (x(0), y(0)))
  })
}

if (consulta.has('teste')) window.codem = { h, ScrollTrigger, gsap, abrindo, tudoPronto }
