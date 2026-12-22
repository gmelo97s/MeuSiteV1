// Gravações só baixam e só tocam quando estão em cena.
export function tocar(v) {
  if (!v) return
  if (!v.src) v.src = v.dataset.src
  const p = v.play()
  if (p) p.catch(() => {})
}
export const parar = (v) => v && !v.paused && v.pause()

export function emCena(el, entra, sai, margem = '0px') {
  const io = new IntersectionObserver(([e]) => (e.isIntersecting ? entra() : sai()), { rootMargin: margem, threshold: 0.12 })
  io.observe(el)
  return io
}
