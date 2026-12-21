import { searches } from './rival.js'

// Digita uma busca, mostra quem apareceu, espera a leitura e passa para a próxima.
export function initRival(reduced) {
  const card = document.querySelector('.rival')
  const query = card.querySelector('[data-query]')
  let index = 0
  let length = searches[0].length
  let timer = 0
  let visible = false

  function next() {
    timer = 0
    if (!visible || document.hidden || reduced.matches) return
    // Enquanto a abertura ou outro painel cobre a tela, o cartão espera com a resposta à vista.
    if (document.querySelector('dialog[open]')) return wait(1200)
    if (card.classList.contains('found')) {
      card.classList.remove('found')
      index = (index + 1) % searches.length
      length = 0
      query.textContent = ''
      return wait(420)
    }
    if (length < searches[index].length) {
      query.textContent = searches[index].slice(0, ++length)
      return wait(38 + Math.random() * 46)
    }
    card.classList.add('found')
    wait(3100)
  }
  function wait(ms) {
    clearTimeout(timer)
    timer = setTimeout(next, ms)
  }
  function resume() {
    if (reduced.matches) {
      clearTimeout(timer)
      query.textContent = searches[index]
      card.classList.add('found')
    } else if (visible && !document.hidden && !timer) wait(card.classList.contains('found') ? 3100 : 700)
  }
  new IntersectionObserver(([entry]) => {
    visible = entry.isIntersecting
    resume()
  }).observe(card)
  document.addEventListener('visibilitychange', resume)
  reduced.addEventListener('change', resume)
}
