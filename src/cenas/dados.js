import { gsap, $, $$, lugar, palavras, toque } from '../util/motor.js'
import { elo, mistura } from '../util/forma.js'
import { numeros } from '../dados/fontes.js'

// Cem O's. O número que você lê é a quantidade deles que está cheia.
export function dados() {
  const sec = $('.dados')
  const palco = $('.palco', sec)
  const os = $$('.cem i', sec)
  const blocos = $$('.dado', sec)
  const cortina = $('.cortina', sec)
  const fim = $('.dados-fim', sec)
  const pFim = palavras(fim)
  const alvo = os[54]
  // enche de baixo para cima, da esquerda para a direita
  const ordem = os.map((o, i) => ({ o, k: (9 - Math.floor(i / 10)) * 10 + (i % 10) })).sort((a, b) => a.k - b.k).map((x) => x.o)
  const estado = { n: 0 }
  let antes = -1
  function pinta() {
    const n = Math.round(estado.n)
    if (n === antes) return
    antes = n
    ordem.forEach((o, i) => o.classList.toggle('cheio', i < n))
  }
  const visor = blocos.map((b) => $('strong', b))
  const mostra = (i) => () => {
    visor[i].textContent = Math.round(estado.n)
    pinta()
  }
  const c = { a: 0 }
  function abre() {
    const W = palco.offsetWidth
    const H = palco.offsetHeight
    const l = lugar(alvo, palco)
    const k = Math.pow(c.a, 1.6)
    const w = l.w * Math.pow((W * 1.7) / l.w, k)
    const h = l.h * Math.pow((H * 1.7) / l.h, k)
    const x = mistura(l.x + l.w / 2, W / 2, k) - w / 2
    const y = mistura(l.y + l.h / 2, H / 2, k) - h / 2
    cortina.style.visibility = c.a > 0 ? 'visible' : 'hidden'
    cortina.style.clipPath = c.a > 0.999 ? 'none' : `path("${elo(x, y, w, h)}")`
    document.dispatchEvent(new Event('tema'))
    sec.dataset.tema = c.a > 0.86 ? 'escuro' : 'claro'
  }

  // a contagem começa enquanto a tela sobe: quando ela para, o primeiro número já está dito
  const lento = toque ? true : 0.4
  gsap.timeline({ defaults: { ease: 'none' }, scrollTrigger: { trigger: sec, start: 'top 82%', end: 'top top', scrub: lento } })
    .fromTo(estado, { n: 0 }, { n: numeros[0].valor, duration: 1, ease: 'power1.out', onUpdate: mostra(0) })
  const tl = gsap.timeline({ defaults: { ease: 'none' }, scrollTrigger: { trigger: sec, start: 'top top', end: 'bottom bottom', scrub: lento } })
  const [a, b, d] = blocos
  gsap.set([b, d], { autoAlpha: 0 })
  fim.style.visibility = 'visible'
  tl.to(a, { autoAlpha: 0, y: -40, duration: 0.14, ease: 'power2.in' }, 0.54)
    .fromTo(b, { autoAlpha: 0, y: 50 }, { autoAlpha: 1, y: 0, duration: 0.2, ease: 'power3.out' }, 0.68)
    .fromTo(estado, { n: numeros[0].valor }, { n: numeros[1].valor, duration: 0.3, onUpdate: mostra(1), immediateRender: false }, 0.66)
    .to(b, { autoAlpha: 0, y: -40, duration: 0.14, ease: 'power2.in' }, 1.36)
    .fromTo(d, { autoAlpha: 0, y: 50 }, { autoAlpha: 1, y: 0, duration: 0.2, ease: 'power3.out' }, 1.5)
    .fromTo(estado, { n: numeros[1].valor }, { n: numeros[2].valor, duration: 0.5, ease: 'power1.inOut', onUpdate: mostra(2), immediateRender: false }, 1.46)
    .to(d, { autoAlpha: 0, y: -40, duration: 0.14, ease: 'power2.in' }, 2.24)
    .fromTo(pFim, { yPercent: 115 }, { yPercent: 0, duration: 0.24, stagger: 0.04, ease: 'power3.out' }, 2.38)
    .fromTo(estado, { n: numeros[2].valor }, { n: 0, duration: 0.24, onUpdate: pinta, immediateRender: false }, 2.34)
    .fromTo(c, { a: 0 }, { a: 1, duration: 0.5, onUpdate: abre }, 2.68)
    .to(pFim, { color: '#fff', duration: 0.1 }, 2.9)
  gsap.fromTo(os, { scale: 0 }, { scale: 1, duration: 0.6, ease: 'back.out(1.6)', stagger: { each: 0.008, from: 'end' }, scrollTrigger: { trigger: sec, start: 'top 72%', once: true }, clearProps: 'scale' })
  addEventListener('resize', abre)
}
