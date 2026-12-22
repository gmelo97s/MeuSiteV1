import { gsap, $$ } from '../util/motor.js'

// O nome da Codem abre, o O sai dele e entra na frase do cliente.
// Enquanto ela roda, a história ainda não está ligada à rolagem: uma não mexe nas peças da outra.
export function abertura(h, { agora = false } = {}) {
  const raiz = document.documentElement
  const [c, o, resto] = $$('.abertura svg path')
  const { v, pinta } = h
  if (!raiz.classList.contains('abrindo') && !agora) {
    v.abre = 1
    pinta()
    raiz.classList.add('pronto')
    return { fim: Promise.resolve() }
  }
  if (agora) {
    h.texto.pausar()
    h.desmontar()
  }
  raiz.classList.add('abrindo')
  v.abre = 0
  gsap.set('.portal', { opacity: 0 })
  pinta()
  gsap.set(o, { autoAlpha: 0 })
  raiz.classList.add('pronto')
  let acabou
  const fim = new Promise((ok) => (acabou = ok))
  const tl = gsap.timeline({
    defaults: { ease: 'power4.inOut' },
    onComplete() {
      raiz.classList.remove('abrindo')
      gsap.set('.frase, .convite, .topo, .portal, .fb, .fm, .f1 > span, .f3 > span', { clearProps: 'opacity,visibility,transform' })
      try { sessionStorage.setItem('codem-visto', '1') } catch (e) {}
      h.texto.seguir()
      acabou()
    },
  })
  tl.fromTo(c, { x: 60, autoAlpha: 0 }, { x: 0, autoAlpha: 1, duration: 0.45, ease: 'power3.out' }, 0)
    .fromTo(resto, { x: -60, autoAlpha: 0 }, { x: 0, autoAlpha: 1, duration: 0.45, ease: 'power3.out' }, 0)
    .to(v, { abre: 1, duration: 1.05, onUpdate: pinta }, 0.36)
    .to(c, { x: -420, autoAlpha: 0, duration: 0.6, ease: 'power3.in' }, 0.36)
    .to(resto, { x: 520, autoAlpha: 0, duration: 0.6, ease: 'power3.in' }, 0.36)
    .to('.portal', { opacity: 1, duration: 0.36, ease: 'power1.inOut' }, 0.56)
    .set('.frase', { opacity: 1 }, 0.78)
    .fromTo('.fb', { xPercent: -140, autoAlpha: 0 }, { xPercent: 0, autoAlpha: 1, duration: 0.8, ease: 'power4.out' }, 0.86)
    .fromTo('.fm', { xPercent: 110, autoAlpha: 0 }, { xPercent: 0, autoAlpha: 1, duration: 0.8, ease: 'power4.out' }, 0.86)
    .fromTo('.f1 > span', { yPercent: 115 }, { yPercent: 0, duration: 0.75, ease: 'power4.out' }, 0.92)
    .fromTo('.f3 > span', { yPercent: 115 }, { yPercent: 0, duration: 0.75, ease: 'power4.out' }, 0.98)
    .fromTo('.convite', { y: 36, autoAlpha: 0 }, { y: 0, autoAlpha: 1, duration: 0.65, ease: 'power3.out' }, 1.06)
    .fromTo('.topo', { y: -30, autoAlpha: 0 }, { y: 0, autoAlpha: 1, duration: 0.55, ease: 'power3.out' }, 1.1)
  // quem já quer rolar não espera
  const pular = () => tl.timeScale(3)
  addEventListener('wheel', pular, { once: true, passive: true })
  addEventListener('touchmove', pular, { once: true, passive: true })
  addEventListener('keydown', pular, { once: true })
  return { tl, fim }
}
