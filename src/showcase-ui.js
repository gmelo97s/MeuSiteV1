import { depth } from './depth.js'

export function initShowcase(reduced) {
  const scene = document.querySelector('.peek')
  const deck = scene.querySelector('.album-stack')
  const pages = [...deck.querySelectorAll('.album-page')]
  const options = [...scene.querySelectorAll('input')]
  const captions = scene.querySelectorAll('.peek-end p')
  const counter = scene.querySelector('.album-bar strong')
  let current = 0
  function show(index) {
    current = (index + pages.length) % pages.length
    options[current].checked = true
    counter.textContent = String(current + 1).padStart(2, '0')
    pages.forEach((page, i) => {
      page.dataset.level = (i - current + pages.length) % pages.length
      captions[i].hidden = i !== current
    })
  }
  scene.addEventListener('change', () => show(options.findIndex((el) => el.checked)))
  scene
    .querySelectorAll('[data-step]')
    .forEach((b) => b.addEventListener('click', () => show(current + Number(b.dataset.step))))
  let origin
  deck.addEventListener('pointerdown', (e) => {
    if (!e.isPrimary || e.button !== 0) return
    deck.setPointerCapture(e.pointerId)
    origin = { x: e.clientX, y: e.clientY }
  })
  deck.addEventListener('pointerup', (e) => {
    if (!e.isPrimary || !origin) return
    const dx = e.clientX - origin.x
    if (Math.abs(dx) > 36 && Math.abs(dx) > Math.abs(e.clientY - origin.y)) show(current - Math.sign(dx))
    origin = null
  })
  deck.addEventListener('pointercancel', () => (origin = null))
  window.addEventListener('pageshow', () => show(options.findIndex((el) => el.checked)))
  depth(reduced, {
    '.peek': (set, s, x, y, small) => {
      set('lift', s * (small ? -10 : -46))
      set('twist', s * (small ? 9 : 18) + x * 9, 'deg')
      set('lean', s * 5 - y * 7, 'deg')
    },
  })
}
