export function initLaunch(reduced) {
  const root = document.querySelector('.landing')
  if (!root) return
  const mobile = matchMedia('(max-width:740px)')
  const scene = root.querySelector('.launch-scene')
  const photo = scene.querySelector('img')
  const light = scene.querySelector('.launch-light')
  const rig = root.querySelector('.launch-rig')
  const demo = root.querySelector('.demo')
  const reflection = root.querySelector('.sheen')
  const screen = demo.querySelector('img')
  const shadow = root.querySelector('.launch-shadow')
  let visible = false,
    frame = 0,
    w = 1,
    h = 1,
    previous = 0
  let cx = 0,
    cy = 0,
    x = 0,
    y = 0,
    focus = 0,
    scroll = 0
  const clamp = (v) => Math.max(0, Math.min(1, v))
  function render(ts) {
    frame = 0
    if (!visible || !w || !h || document.hidden || reduced.matches) return
    const dt = Math.min(0.05, (ts - previous) / 1000)
    previous = ts
    const damp = 1 - Math.exp(-9 * dt)
    const target = clamp(-root.getBoundingClientRect().top / h)
    scroll += (target - scroll) * damp
    cx += (x - cx) * damp
    cy += (y - cy) * damp
    const narrow = mobile.matches
    if (narrow) {
      // The card stays under the thumb. Only the layers inside the glass shift.
      screen.style.scale = 1 + scroll * 0.12
      screen.style.translate = '0 ' + scroll * 15 + 'px'
      reflection.style.translate = scroll * 130 + '% 0'
      if (Math.abs(target - scroll) > 0.001) update()
      return
    }
    photo.style.transform = `translate3d(${cx * 16}px,${cy * 13 + scroll * h * 0.29}px,0)`
    const interacting = demo.matches(':focus-within,.testing')
    focus += (Number(interacting) - focus) * damp
    const freedom = focus > 0.985 ? 0 : 1 - focus
    const pitch = (cy * 6 + scroll * 19) * freedom
    const yaw = cx * 11 * freedom
    rig.style.transform = `translate3d(${cx * 18 * freedom}px,${(cy * 15 + scroll * h * 0.13) * freedom}px,${scroll * -240 * freedom}px) rotateY(${yaw}deg) rotateX(${pitch}deg)`
    light.style.transform = `translate3d(${-cx * 72}px,${-cy * 45}px,0)`
    reflection.style.translate = cx * 37 + scroll * 115 + '% 0'
    shadow.style.transform = `translate3d(${cx * 26 * freedom}px,${(cy * 14 + scroll * 68) * freedom}px,0) scale(${1 + (cy * 0.12 - scroll * 0.3) * freedom})`
    const delta = Math.max(
      Math.abs(target - scroll),
      Math.abs(x - cx),
      Math.abs(y - cy),
      Math.abs(Number(interacting) - focus),
    )
    if (delta > 0.0001) update()
  }
  function update() {
    if (visible && !document.hidden && !reduced.matches && !frame) frame = requestAnimationFrame(render)
  }
  function reset() {
    cancelAnimationFrame(frame)
    frame = 0
    for (const el of [photo, light, reflection, screen, rig, shadow]) {
      el.style.removeProperty('transform')
      el.style.removeProperty('translate')
      el.style.removeProperty('scale')
    }
    update()
  }
  new IntersectionObserver(([item]) => {
    visible = item.isIntersecting
    if (!visible) {
      cancelAnimationFrame(frame)
      frame = 0
    } else update()
  }).observe(root)
  new ResizeObserver(() => {
    w = scene.clientWidth
    h = scene.clientHeight
    update()
  }).observe(scene)
  root.addEventListener('pointermove', (event) => {
    if (!w || !h || event.pointerType === 'touch' || mobile.matches) return
    x = (2 * event.clientX) / w - 1
    y = (2 * event.clientY) / h - 1
    update()
  })
  root.addEventListener('pointerleave', () => {
    x = 0
    y = 0
    update()
  })
  demo.addEventListener('focusin', update)
  demo.addEventListener('focusout', update)
  document.addEventListener('scroll', update, { passive: true })
  document.addEventListener('visibilitychange', update)
  reduced.addEventListener('change', reset)
  mobile.addEventListener('change', reset)
}
