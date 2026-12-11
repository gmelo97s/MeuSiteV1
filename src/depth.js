// Scroll position sets the camera height. The pointer eases separately so
// controls don't move away while a visitor is trying to click them.
export function depth(reduced, scenes) {
  const visible = new Set()
  const targets = new Map(
    Object.entries(scenes).map(([selector, paint]) => [document.querySelector(selector), paint]),
  )
  let frame = 0
  let x = 0,
    y = 0,
    targetX = 0,
    targetY = 0
  function draw() {
    frame = 0
    if (document.hidden || !visible.size) return
    const still = reduced.matches
    x = still ? 0 : x + (targetX - x) * 0.12
    y = still ? 0 : y + (targetY - y) * 0.12
    for (const el of visible) {
      const { top, height } = el.getBoundingClientRect()
      const scroll = still
        ? 0
        : Math.min(1, Math.max(-1, (innerHeight - height - 2 * top) / (innerHeight + height)))
      const set = (name, value, unit = 'px') => el.style.setProperty('--' + name, value.toFixed(2) + unit)
      targets.get(el)(set, scroll, x, y, innerWidth <= 740)
    }
    if (!still && (Math.abs(x - targetX) > 0.001 || Math.abs(y - targetY) > 0.001)) schedule()
  }
  function schedule() {
    if (!frame && visible.size) frame = requestAnimationFrame(draw)
  }
  const observer = new IntersectionObserver(
    (entries) => {
      for (const entry of entries) {
        if (entry.isIntersecting) visible.add(entry.target)
        else visible.delete(entry.target)
      }
      schedule()
    },
    { rootMargin: '50px 0px' },
  )
  targets.forEach((paint, el) => observer.observe(el))
  addEventListener(
    'pointermove',
    (e) => {
      if (e.pointerType !== 'mouse' || reduced.matches || !visible.size) return
      targetX = (2 * e.clientX) / innerWidth - 1
      targetY = (2 * e.clientY) / innerHeight - 1
      schedule()
    },
    { passive: true },
  )
  addEventListener('scroll', schedule, { passive: true })
  addEventListener('resize', schedule)
  document.addEventListener('visibilitychange', schedule)
  reduced.addEventListener('change', schedule)
}
