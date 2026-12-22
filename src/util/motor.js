import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)
ScrollTrigger.config({ ignoreMobileResize: true })
gsap.defaults({ ease: 'power3.out', duration: 0.8 })

export { gsap, ScrollTrigger }
export const animado = document.documentElement.classList.contains('anima')
// a mesma condição do CSS: tela larga, ou celular deitado
const deitado = matchMedia('(min-width: 900px), (min-width: 640px) and (max-height: 500px)')
export const largo = () => deitado.matches
export const toque = matchMedia('(pointer: coarse)').matches
export const $ = (s, el = document) => el.querySelector(s)
export const $$ = (s, el = document) => [...el.querySelectorAll(s)]

// Posição dentro de um pai, sem contar transformações em andamento.
export function lugar(el, pai) {
  let x = 0
  let y = 0
  for (let e = el; e && e !== pai; e = e.offsetParent) {
    x += e.offsetLeft
    y += e.offsetTop
  }
  return { x, y, w: el.offsetWidth, h: el.offsetHeight }
}

// Quebra um texto em palavras com máscara, para subir de baixo para cima.
export function palavras(el) {
  if (el.dataset.partido) return $$('.pal > span', el)
  el.dataset.partido = '1'
  const anda = (no) => {
    for (const f of [...no.childNodes]) {
      if (f.nodeType === 3) {
        const grupo = document.createDocumentFragment()
        for (const p of f.textContent.split(/(\s+)/)) {
          if (!p) continue
          if (/^\s+$/.test(p)) grupo.append(' ')
          else {
            const a = document.createElement('span')
            a.className = 'pal'
            const b = document.createElement('span')
            b.textContent = p
            a.append(b)
            grupo.append(a)
          }
        }
        f.replaceWith(grupo)
      } else if (f.nodeType === 1 && f.tagName !== 'BR' && f.tagName !== 'svg') anda(f)
    }
  }
  anda(el)
  return $$('.pal > span', el)
}

// Título que sobe quando entra na tela. Só nos títulos das telas sem rolagem guiada.
export function sobe(el, op = {}) {
  if (!animado) return
  const p = palavras(el)
  gsap.from(p, { yPercent: 112, duration: 1.05, ease: 'power4.out', stagger: 0.055, scrollTrigger: { trigger: el, start: 'top 86%', once: true }, ...op })
}
