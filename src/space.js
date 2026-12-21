import { orbitLayer } from './orbit.js'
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
          ((code ? 0.58 : 0.39) + Math.sin(t * 1.3 + p.phase) * 0.18) *
          (w > 740 && px < w * 0.45 ? 0.14 : 1) *
          Math.min(1, (0.88 - py / h) * 5)
        ctx.fillStyle = p.ember && (code || p.radius > 0.6) ? '#eb5424' : '#3c3c45'
        if ((code && p.radius > 0.37) || (p.radius > 0.84 && px > w * 0.45)) {
          ctx.font = '12px monospace'
          ctx.fillText((Math.floor(t * 2 + p.phase) % 2).toString(), px, py)
        } else {
          ctx.beginPath()
          ctx.arc(px, py, p.radius * Math.min(1.5, depth), 0, Math.PI * 2)
          ctx.fill()
        }
      }
      // A few columns from the opening drift behind the visor.
      const compact = w <= 740
      const count = compact ? 12 : 25
      const symbols = '01/<>01CODEM'
      ctx.font = (compact ? '10' : '12') + 'px monospace'
      for (let j = 0; j < count; j++) {
        const d = 0.6 + ((j * 17) % 19) / 18
        const left = w * ((compact ? 0 : 0.46) + ((j * 0.618) % 1) * (compact ? 1 : 0.56)) + x * d * 23
        const top = h * (compact ? 0.28 : 0.1)
        const extent = h * (compact ? 0.43 : 0.74)
        const step = 14 * d
        const span = code ? 13 : 7
        const pos = ((t * 0.068 * d + j * 0.236 + 1 - scroll * 0.27) % 1) * (extent + step * span)
        for (let k = 0; k < span; k++) {
          const py = pos - k * step + y * 12
          if (py < 0 || py > extent) continue
          ctx.globalAlpha = (1 - k / span) * (code ? 0.56 : 0.19) * Math.min(1, py / 56, (extent - py) / 56)
          ctx.fillStyle = k === 0 && j % 5 === 1 ? '#dd4b13' : '#373940'
          ctx.fillText(symbols[(j * k + k + Math.floor(t * 2 * d)) % symbols.length], left, top + py)
        }
      }
      // One brief arc across the empty part of the sky every few seconds.
      const q = (t + 6.6) % 10
      if (q < 1.1) {
        const px = (0.7 - q * 0.33) * w,
          py = (0.03 + 0.19 * q) * h
        const flare = ctx.createLinearGradient(px, py, px + 108, py - 36)
        flare.addColorStop(0, '#17171b')
        flare.addColorStop(1, '#23232b00')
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
    ctx.fillStyle = '#141417'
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
      ctx.fillStyle = '#141417'
      ctx.fillRect(x - 5, y - 5, 10, 10)
      const l = Math.min(94, 9 + base * 86 + light * 43)
      ctx.fillStyle = light > 0.6 && cell.phase > 4 ? '#ff5b24' : 'hsl(230 4% ' + l + '%)'
      ctx.fillText(letters[Math.floor(Math.random() * letters.length)], x, y)
    }
  }
}

export function initSpace(reduced) {
  const hero = document.querySelector('.hero')
  const get = (s) => hero.querySelector(s)
  const explorer = get('.explorer'),
    suit = get('.suit'),
    bg = get('.ground'),
    intro = get('.intro'),
    card = get('.rival')
  const img = get('.astronaut'),
    grid = get('.ascii'),
    button = document.querySelector('[data-code]')
  const stars = starField(get('.stars'))
  const orbit = orbitLayer(get('.stars'), get('.orbit-front'))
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
    // A mobile tab can hide the scene before IntersectionObserver fires.
    if (!visible || document.hidden || !hero.offsetHeight || document.querySelector('dialog[open]')) return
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
    bg.style.transform = `translate3d(${-x * 2}%,${-y * 4 + progress * 21}%,0) scale(${1.04 - lift * 0.048 + progress * 0.16})`
    intro.style.transform = `translate3d(0,${-progress * 13}%,0)`
    // O cartão boia ao contrário do traje, como se estivesse mais perto de quem olha.
    card.style.transform = `translate3d(${x * 15}px,${y * 11 - lift * 5 - progress * 190}px,0) rotate(${roll * 0.7 - 2}deg)`
    card.style.opacity = Math.max(0, 1 - progress * 2.4)
    stars.draw(t, x, y, progress, coded)
    orbit.draw(t, x, y, progress, coded)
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
  function reveal() {
    if (reduced.matches) return
    const parts = [...intro.querySelectorAll('h1 > span,.sting,.actions,.promise')]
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
    orbit.resize()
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
  return reveal
}
