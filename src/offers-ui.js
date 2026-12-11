import { depth } from './depth.js'

export function initOffers(reduced) {
  const panel = document.querySelector('.partner')
  const action = panel.querySelector('a')
  const url = new URL(action.href)
  const initial = url.searchParams.get('text')
  document.querySelectorAll('.partner-link').forEach((trigger) => {
    trigger.addEventListener('click', (e) => {
      if (!panel.showModal || e.ctrlKey || e.metaKey || e.shiftKey || e.altKey) return
      e.preventDefault()
      panel.showModal()
    })
  })
  panel.addEventListener('change', (e) => {
    url.searchParams.set('text', (initial + ' ' + e.target.value).trim())
    action.href = url.href
  })
  panel.addEventListener('click', (e) => {
    if (e.target !== panel) return
    const b = panel.getBoundingClientRect()
    if (e.clientX < b.left || e.clientX > b.right || e.clientY < b.top || e.clientY > b.bottom) panel.close()
  })
  depth(reduced, {
    '.offers': (set, s, x, y, small) => {
      set('key-turn', s * 26 + x * 10, 'deg')
      set('loop-turn', -s * 21 - y * 12, 'deg')
      set('float', s * (small ? 16 : 36) - y * 9)
      set('sheen', 50 - s * 65 + x * 23, '%')
    },
  })
}
