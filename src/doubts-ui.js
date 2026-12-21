// A linha laranja risca a objeção enquanto a resposta é lida: ela é o relógio.
// Quando termina de riscar, passa para a próxima.
export function initDoubts(reduced) {
  const root = document.querySelector('.doubts')
  const rows = [...root.querySelectorAll('.doubt')]
  const answers = [...root.querySelectorAll('.answer')]
  const toggle = root.querySelector('.doubts-pause')
  const reading = 4400
  let clock
  let visible = false
  let paused = false

  function sync() {
    if (!clock || clock.playState === 'finished') return
    if (visible && !paused && !document.hidden) clock.play()
    else clock.pause()
  }
  function show(index) {
    clock?.cancel()
    clock = null
    rows.forEach((row, i) => {
      row.setAttribute('aria-pressed', String(i === index))
      row.classList.toggle('done', i < index)
    })
    answers.forEach((answer, i) => answer.classList.toggle('on', i === index))
    if (reduced.matches) return
    const row = rows[index]
    clock = row
      ? row.firstElementChild.animate([{ backgroundSize: '0% 100%' }, { backgroundSize: '100% 100%' }], reading)
      : answers[index].animate(null, 3000)
    clock.onfinish = () => show((index + 1) % answers.length)
    sync()
  }
  rows.forEach((row, i) => row.addEventListener('click', () => show(i)))
  toggle.addEventListener('click', () => {
    paused = !paused
    toggle.setAttribute('aria-pressed', String(paused))
    toggle.setAttribute('aria-label', paused ? 'Retomar as respostas' : 'Pausar as respostas')
    sync()
  })
  new IntersectionObserver(
    ([entry]) => {
      visible = entry.isIntersecting
      if (visible && !clock) show(0)
      else sync()
    },
    { threshold: 0.35 },
  ).observe(root.querySelector('.doubts-grid'))
  document.addEventListener('visibilitychange', sync)
  reduced.addEventListener('change', () => show(0))
}
