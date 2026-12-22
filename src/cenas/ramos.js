import { $, $$, gsap, sobe, animado } from '../util/motor.js'
import { mudar, ouvir, estado } from '../util/estado.js'

// Dez O's em pé. O escolhido abre e conta o que aquele dono faz bem.
export function pilulas() {
  const sec = $('.ramos')
  const bs = $$('.pilula', sec)
  const marca = (slug) => bs.forEach((b) => b.setAttribute('aria-pressed', String(b.value === slug)))
  bs.forEach((b) => {
    b.addEventListener('click', () => {
      marca(b.value)
      if (!estado.nome) mudar({ ramo: b.value })
    })
    b.addEventListener('pointerenter', (e) => e.pointerType === 'mouse' && marca(b.value))
  })
  ouvir((e) => marca(e.ramo))
  if (estado.nome) marca(estado.ramo)
  if (!animado) return
  sobe($('h2', sec))
  gsap.from(bs, { y: 120, autoAlpha: 0, duration: 1, ease: 'power4.out', stagger: 0.06, clearProps: 'transform,opacity,visibility', scrollTrigger: { trigger: $('.pilulas', sec), start: 'top 82%', once: true } })
}

export function preco() {
  if (!animado) return $('.trinta i').classList.add('cheio')
  sobe($('.preco h2'))
  const planos = $$('.plano')
  gsap.from(planos, { y: 110, duration: 1.1, ease: 'power4.out', stagger: 0.12, scrollTrigger: { trigger: '.preco-par', start: 'top 84%', once: true } })
  const n = $('[data-conta]')
  const c = { x: 0 }
  gsap.to(c, { x: Number(n.dataset.conta), duration: 1.5, ease: 'power3.out', onUpdate: () => (n.textContent = Math.round(c.x)), scrollTrigger: { trigger: planos[0], start: 'top 70%', once: true } })
  // trinta dias: acendem um a um e sobra o preço de um só
  const dias = $$('.trinta i')
  dias[0].classList.add('cheio')
  gsap.from(dias, { scale: 0, duration: 0.5, ease: 'back.out(1.8)', stagger: 0.03, scrollTrigger: { trigger: '.trinta', start: 'top 88%', once: true } })
  gsap.from('.plano-seu .zero', { scaleY: 0, transformOrigin: '50% 100%', duration: 0.9, ease: 'back.out(1.6)', stagger: 0.12, delay: 0.25, scrollTrigger: { trigger: planos[1], start: 'top 74%', once: true } })
}
