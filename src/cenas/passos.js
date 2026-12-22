import { gsap, $, $$, sobe, toque, largo } from '../util/motor.js'

// O O vira relógio de 24 horas e termina como o zero do R$ 0.
export function passos() {
  const sec = $('.passos')
  const [audio, obra, link] = $$('.relogio-dentro > div', sec)
  const volta = $('.volta', sec)
  const trilho = $('.trilho', sec)
  const hora = $('[data-hora]', sec)
  const itens = $$('.passos-lista li', sec)
  const relogio = $('.relogio', sec)
  const rs = $('.relogio-rs', sec)
  const h = { x: 0 }
  const marca = () => (hora.textContent = Math.round(h.x))
  // R$ e o zero cabem juntos, no centro (celular) ou na metade direita (computador)
  const reduz = () => {
    const cabe = !largo() ? innerWidth - 44 : innerWidth * 0.47
    return Math.min(0.86, cabe / (rs.offsetWidth * 1.06 + relogio.offsetWidth))
  }
  sobe($('h2', sec))
  gsap.set([obra, link], { autoAlpha: 0 })
  gsap.set(itens.slice(1), { autoAlpha: 0, y: 30 })
  const troca = (tl, i, t) =>
    tl.to(itens[i - 1], { autoAlpha: 0, y: -24, duration: 0.14, ease: 'power2.in' }, t)
      .fromTo(itens[i], { autoAlpha: 0, y: 30 }, { autoAlpha: 1, y: 0, duration: 0.2, ease: 'power3.out' }, t + 0.13)
  const tl = gsap.timeline({ defaults: { ease: 'none' }, scrollTrigger: { trigger: sec, start: 'top top', end: 'bottom bottom', invalidateOnRefresh: true, scrub: toque ? true : 0.4 } })
  tl.fromTo(volta, { strokeDashoffset: 1004 }, { strokeDashoffset: 0, duration: 2.2 }, 0.1)
    .fromTo(h, { x: 0 }, { x: 24, duration: 2.2, onUpdate: marca }, 0.1)
  troca(tl, 1, 0.7)
  tl.to(audio, { autoAlpha: 0, scale: 0.6, duration: 0.18, ease: 'power2.in' }, 0.7)
    .fromTo(obra, { autoAlpha: 0, y: 40, scale: 0.8 }, { autoAlpha: 1, y: 0, scale: 1, duration: 0.24, ease: 'power3.out' }, 0.84)
    .fromTo($('img', obra), { clipPath: 'inset(0 0 100% 0)' }, { clipPath: 'inset(0 0 0% 0)', duration: 0.3, ease: 'power2.inOut' }, 0.98)
    .fromTo($$('i', obra), { scaleX: 0 }, { scaleX: 1, duration: 0.2, stagger: 0.09, ease: 'power3.out' }, 1.14)
  troca(tl, 2, 1.72)
  tl.to(obra, { autoAlpha: 0, scale: 0.3, duration: 0.2, ease: 'power2.in' }, 1.74)
    .fromTo(link, { autoAlpha: 0, scale: 0 }, { autoAlpha: 1, scale: 1, duration: 0.24, ease: 'back.out(2)' }, 1.92)
    .to(link, { scale: 0.86, duration: 0.06, yoyo: true, repeat: 1 }, 2.24)
  troca(tl, 3, 2.44)
  tl.to(link, { autoAlpha: 0, scale: 0, duration: 0.18, ease: 'power2.in' }, 2.44)
    .to($('.relogio-hora', sec), { autoAlpha: 0, duration: 0.12 }, 2.44)
    .to([volta, trilho], { strokeWidth: 15.5, duration: 0.34, ease: 'power2.inOut' }, 2.56)
    .to(relogio, { x: () => (rs.offsetWidth * reduz()) / 2, scale: reduz, duration: 0.38, ease: 'power2.inOut' }, 2.54)
    .fromTo(rs, { opacity: 0, x: -60 }, { opacity: 1, x: 0, duration: 0.24, ease: 'power3.out' }, 2.74)
    .to({}, { duration: 0.3 }, 3.1)
}
