// Perspective projection for the particles. Each star has its own distance,
// so the camera can move with the pointer without moving the page content.
function starField(canvas) {
  const ctx = canvas.getContext('2d')
  let w, h, points
  function resize() {
    const scale = Math.min(devicePixelRatio, 1.6)
    w = canvas.clientWidth
    h = canvas.clientHeight
    canvas.width = w * scale
    canvas.height = h * scale
    ctx.setTransform(scale, 0, 0, scale, 0, 0)
    points = Array.from({ length: Math.min(860, (w * h) / 1630) }, () => ({
      x: Math.random() - 0.5,
      y: Math.random() - 0.5,
      z: Math.random(),
      speed: 0.006 + Math.random() * 0.018,
      phase: Math.random() * 2 * Math.PI,
      radius: 0.18 + Math.random() ** 4 * 0.98,
      ember: Math.random() > 0.86,
    }))
  }
  resize()
  return {
    resize,
    draw(t, x, y, scroll, code) {
      ctx.clearRect(0, 0, w, h)
      for (const p of points) {
        const z = 1 - ((p.z + p.speed * t + scroll * 0.16) % 1)
        const depth = 1 / (z + 0.18)
        const px = w * (0.5 + p.x * 1.32 * depth) + x * depth * 9
        const py = h * (0.5 + p.y * 1.32 * depth) + (y * 10 - scroll * 48) * depth
        if (px < 0 || px > w || py < 0 || py > h * 0.88) continue
        ctx.globalAlpha =
          Math.min(1, (1 - z) * 6, z * 7) *
          (0.56 + Math.sin(t * 1.3 + p.phase) * 0.29) *
          Math.min(1, (0.88 - py / h) * 5)
        ctx.fillStyle = p.ember || code ? '#ff8245' : '#fcf7ed'
        if (code && p.radius > 0.62) {
          ctx.font = '12px monospace'
          ctx.fillText((Math.floor(t * 2 + p.phase) % 2).toString(), px, py)
        } else {
          ctx.beginPath()
          ctx.arc(px, py, p.radius * Math.min(1.5, depth), 0, Math.PI * 2)
          ctx.fill()
        }
      }
      // One brief arc across the empty part of the sky every few seconds.
      const q = (t + 6.6) % 10
      if (q < 1.1) {
        const px = (0.7 - q * 0.33) * w,
          py = (0.03 + 0.19 * q) * h
        const flare = ctx.createLinearGradient(px, py, px + 108, py - 36)
        flare.addColorStop(0, '#ffeddd')
        flare.addColorStop(1, '#ff6e1d00')
        ctx.strokeStyle = flare
        ctx.globalAlpha = 0.65 * Math.sin((Math.PI * q) / 1.1)
        ctx.beginPath()
        ctx.moveTo(px, py)
        ctx.lineTo(px + 108, py - 36)
        ctx.stroke()
      }
      ctx.globalAlpha = 1
    },
  }
}

// Build a character grid once from the suit's luminance. In code mode
// refresh only the glyphs crossed by a moving column of light.
function codeGrid(canvas, image) {
  const ctx = canvas.getContext('2d')
  const columns = innerWidth <= 740 ? 84 : 144
  canvas.width = canvas.height = columns * 10
  const sample = document.createElement('canvas')
  sample.width = sample.height = columns
  const source = sample.getContext('2d')
  source.drawImage(image, 0, 0, columns, columns)
  const pixels = source.getImageData(0, 0, columns, columns).data
  const letters = '01<>/{}+=:;*CODEM'
  const cells = []
  ctx.font = 'bold 12px monospace'
  ctx.textBaseline = 'middle'
  ctx.textAlign = 'center'
  for (let i = 0; i < pixels.length; i += 4) {
    const [r, g, b, a] = pixels.subarray(i, i + 4)
    if (a < 60) continue
    const l = (r * 0.3 + g * 0.6 + b * 0.1) / 255
    const x = (i / 4) % columns,
      y = Math.floor(i / 4 / columns)
    const cell = { x: x * 10 + 5, y: y * 10 + 5, phase: Math.random() * 6, base: l }
    ctx.fillStyle = '#0e0704'
    ctx.fillRect(cell.x - 5, cell.y - 5, 10, 10)
    cells.push(cell)
  }
  let tick = -1
  return (time) => {
    const frame = Math.floor(time * 10)
    if (frame === tick) return
    const first = tick === -1
    tick = frame
    for (const cell of cells) {
      const { x, y, phase, base } = cell
      const scan = ((time * 420 + phase * 115 - y + canvas.height * 2) % canvas.height) / canvas.height
      const light = Math.max(0, 1 - scan * 12)
      if (!first && scan > 0.18 && Math.random() > 0.015) continue
      ctx.fillStyle = '#0e0704'
      ctx.fillRect(x - 5, y - 5, 10, 10)
      const l = Math.min(94, 9 + base * 86 + light * 43)
      ctx.fillStyle = 'hsl(' + (14 + base * 12) + ' 100% ' + l + '%)'
      ctx.fillText(letters[Math.floor(Math.random() * letters.length)], x, y)
    }
  }
}

export function initSpace(reduced) {
  const hero = document.querySelector('.hero')
  const get = (s) => hero.querySelector(s)
  const explorer = get('.explorer'),
    suit = get('.suit'),
    bg = get('.horizon'),
    intro = get('.intro')
  const img = get('.astronaut'),
    grid = get('.ascii'),
    button = document.querySelector('[data-code]')
  const stars = starField(get('.stars'))
  let visible = true,
    coded = false,
    ascii,
    frame = 0
  let x = 0,
    y = 0,
    targetX = 0,
    targetY = 0,
    elapsed = 0,
    last = 0
  function draw(now) {
    frame = 0
    if (!visible || document.hidden || document.querySelector('dialog[open]')) return
    const still = reduced.matches
    const dt = still ? 0 : Math.min(0.05, (now - last) / 1000)
    last = now
    elapsed += dt
    const t = still ? 0 : elapsed
    x = still ? 0 : x + (targetX - x) * (1 - Math.exp(-dt * 4.2))
    y = still ? 0 : y + (targetY - y) * (1 - Math.exp(-dt * 4.2))
    const progress = still ? 0 : Math.max(0, Math.min(1, scrollY / hero.offsetHeight))
    const lift = Math.sin(t * 0.84) * 1.4
    const roll = Math.sin(t * 0.56) * 1.7
    explorer.style.transform = `translate3d(${x * 1.5}%,${y + lift - progress * 14}%,0) scale(${1 + progress * 0.45}) rotate(${roll - progress * 10}deg)`
    bg.style.transform = `translate3d(${-x * 0.7}%,${-y * 0.5 + progress * 11}%,0) scale(${1.01 + progress * 0.16})`
    intro.style.transform = `translate3d(0,${-progress * 13}%,0)`
    stars.draw(t, x, y, progress, coded)
    if (coded) ascii?.(t)
    if (!still) frame = requestAnimationFrame(draw)
  }
  function schedule() {
    if (!frame) frame = requestAnimationFrame(draw)
  }
  button.addEventListener('click', async () => {
    if (!ascii) {
      if (!img.complete) await img.decode()
      ascii = codeGrid(grid, img)
    }
    coded = !coded
    button.setAttribute('aria-pressed', String(coded))
    suit.classList.toggle('in-code', coded)
    if (coded) ascii(elapsed)
    schedule()
  })
  if (!reduced.matches) {
    const parts = [...intro.querySelectorAll('.tag,h1 span,.lead,.mobile-pitch')]
    parts.forEach((el, i) =>
      el.animate(
        [
          { opacity: 0.1, transform: 'translateY(22px)', filter: 'blur(6px)' },
          { opacity: 1, transform: 'none', filter: 'blur(0)' },
        ],
        { duration: 730, delay: i * 65, easing: 'cubic-bezier(.2,.75,.2,1)', fill: 'backwards' },
      ),
    )
    suit.animate([{ transform: 'translate3d(5%,2%,-160px) rotate(6deg)' }, { transform: 'none' }], {
      duration: 1700,
      easing: 'cubic-bezier(.15,.77,.28,1)',
    })
  }
  hero.addEventListener('pointermove', (e) => {
    if (e.pointerType !== 'mouse') return
    targetX = (2 * e.clientX) / innerWidth - 1
    targetY = (2 * e.clientY) / innerHeight - 1
  })
  hero.addEventListener('pointerleave', () => {
    targetX = targetY = 0
  })
  new IntersectionObserver(([entry]) => {
    visible = entry.isIntersecting
    if (visible) schedule()
  }).observe(hero)
  new ResizeObserver(() => {
    stars.resize()
    schedule()
  }).observe(hero)
  document
    .querySelectorAll('dialog')
    .forEach((dialog) =>
      new MutationObserver(schedule).observe(dialog, { attributes: true, attributeFilter: ['open'] }),
    )
  reduced.addEventListener('change', schedule)
  document.addEventListener('visibilitychange', schedule)
  schedule()
}
