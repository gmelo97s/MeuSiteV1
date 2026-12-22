import { gsap, $, $$, lugar, palavras, toque, sobe, animado, largo } from '../util/motor.js'
import { elo, mistura, limita } from '../util/forma.js'

// Espelho da abertura: a foto do cliente, em tela cheia, encolhe até virar o "o" de "mandar o link".
export function fim() {
  if (!animado) return
  const sec = $('.fim')
  const palco = $('.palco', sec)
  const vaga = $('.fim-vaga', sec)
  const anel = $('.fim-anel', sec)
  const foto = $('.fim-foto', sec)
  const img = $('img', foto)
  const v = { a: 0 }
  let R
  function medir() {
    const l = lugar(vaga, palco)
    const frase = $('.fim-frase', sec)
    // o titulo e centralizado por translate, que nao entra no offset
    const ajuste = frase.offsetHeight * (!largo() ? 0.56 : 0.54)
    R = { W: palco.offsetWidth, H: palco.offsetHeight, x: l.x, y: l.y - ajuste, w: l.w, h: l.h, t: l.h * 0.155 }
    pinta()
  }
  function pinta() {
    if (!R) return
    const k = v.a * v.a * (3 - 2 * v.a)
    const w = R.W * 1.12 * Math.pow(R.w / (R.W * 1.12), k)
    const h = R.H * 1.12 * Math.pow(R.h / (R.H * 1.12), k)
    const cx = mistura(R.W / 2, R.x + R.w / 2, k)
    const cy = mistura(R.H / 2, R.y + R.h / 2, k)
    const q = limita(1 - v.a * 2.4)
    const t = R.t * mistura(0.7, 1, k)
    const x = cx - w / 2
    const y = cy - h / 2
    anel.style.clipPath = `path("${elo(x, y, w, h, q)}")`
    foto.style.clipPath = `path("${elo(x + t, y + t, w - 2 * t, h - 2 * t, q)}")`
    Object.assign(img.style, { left: x + 'px', top: y + 'px', width: w + 'px', height: h + 'px' })
    document.dispatchEvent(new Event('tema'))
    sec.dataset.tema = v.a < 0.34 ? 'escuro' : 'claro'
  }
  medir()
  addEventListener('resize', medir)
  document.fonts && document.fonts.ready.then(medir)
  const linhas = $$('.fim-frase > span:not(.fim-linha), .fim-link', sec)
  const ps = linhas.flatMap((l) => palavras(l))
  const tl = gsap.timeline({ defaults: { ease: 'none' }, scrollTrigger: { trigger: sec, start: 'top 18%', end: 'bottom bottom', scrub: toque ? true : 0.4, onRefresh: medir } })
  tl.to(v, { a: 1, duration: 0.74, onUpdate: pinta }, 0.06)
    .fromTo(ps, { yPercent: 115 }, { yPercent: 0, duration: 0.2, stagger: 0.05, ease: 'power3.out' }, 0.5)
    .fromTo('.fim-antes', { autoAlpha: 0, y: 24 }, { autoAlpha: 1, y: 0, duration: 0.16 }, 0.52)
    .fromTo('.fim-acao', { autoAlpha: 0, y: 40 }, { autoAlpha: 1, y: 0, duration: 0.18, ease: 'power3.out' }, 0.74)
    .to({}, { duration: 0.1 }, 0.92)
}

export function rodape(rever) {
  const b = $('[data-rever]')
  if (!animado) return b.remove()
  b.addEventListener('click', rever)
  const letras = $$('.rodape-logo path')
  gsap.from(letras, { yPercent: 130, duration: 1.2, ease: 'power4.out', stagger: 0.07, scrollTrigger: { trigger: '.rodape-logo', start: 'top 96%', once: true } })
  void sobe
}
