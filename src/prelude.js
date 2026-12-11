import { brand } from './brand.js'
import { drawRabbit, gait } from './rabbit.js'

const sessionKey = 'codem:abertura:1'
const symbols = '0011<>+/{}[]01CODEM'
const { min, max, sin, cos, PI } = Math
const clamp = (n) => max(0, min(1, n))
const ramp = (t, a, b) => clamp((t - a) / (b - a))
const mix = (a, b, f) => a + (b - a) * f
function smooth(t, a, b) {
  const k = ramp(t, a, b)
  return k * k * (3 - 2 * k)
}
function randomSequence(seed) {
  return () => (seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0) / 4294967296
}

// Use the actual outlines from the wordmark rather than a close-looking font.
// Retain vector paths for the final camera movement through the letter O.
function wordmark() {
  const root = new DOMParser().parseFromString(brand, 'image/svg+xml')
  const paths = Array.from(root.querySelectorAll('path,rect,polygon'), (el) => {
    const read = (key) => Number(el.getAttribute(key))
    const line = read('stroke-width')
    let shape
    if (el.localName === 'path') shape = new Path2D(el.getAttribute('d'))
    else if (el.localName === 'polygon') shape = new Path2D('M' + el.getAttribute('points') + 'Z')
    else {
      shape = new Path2D()
      if (read('rx'))
        shape.roundRect(read('x'), read('y'), read('width'), read('height'), { x: read('rx'), y: read('ry') })
      else shape.rect(read('x'), read('y'), read('width'), read('height'))
    }
    return { shape, line }
  })
  return (ctx) => {
    for (const { shape, line } of paths) {
      if (line) {
        ctx.lineWidth = line
        ctx.stroke(shape)
      } else ctx.fill(shape)
    }
  }
}

function logoParticles(mark, rand) {
  const mask = document.createElement('canvas')
  mask.width = 984
  mask.height = 102
  const ink = mask.getContext('2d')
  mark(ink)
  const rgba = ink.getImageData(0, 0, 984, 102).data
  const dots = []
  for (let y = 3; y < 100; y += 7) {
    for (let x = 3; x < 982; x += 7) {
      if (rgba[(y * 984 + x) * 4 + 3] < 125) continue
      const q = x / 982
      const born = q * 1.64 + 0.2 * rand()
      dots.push({
        x: x - 286,
        y: y - 50,
        born,
        lift: gait(born).rise,
        arrival: 2.23 + q * 0.62 + rand() * 0.24,
        index: Math.floor(rand() * symbols.length),
        sx: (rand() - 0.64) * 2,
        sy: (rand() - 0.57) * 2,
        phase: rand() * 2 * PI,
        orange: rand() > 0.94,
      })
    }
  }
  return dots
}

function stage(canvas) {
  const ctx = canvas.getContext('2d')
  const rand = randomSequence(32424)
  const mark = wordmark(),
    dots = logoParticles(mark, rand)
  const columns = Array.from({ length: 68 }, (_, i) => ({
    x: (i + rand()) / 68,
    y: rand(),
    depth: 0.3 + rand() * 0.7,
    count: 5 + Math.round(rand() * 21),
    orange: rand() > 0.9,
    offset: Math.floor(rand() * 101),
  }))
  let w, h, unit, baseline, scale, center, backdrop, aspect
  function resize() {
    w = canvas.clientWidth || window.innerWidth
    h = canvas.clientHeight || window.innerHeight
    aspect = clamp((w / h - 0.72) / 0.86)
    const pixel = min(devicePixelRatio, 2, Math.sqrt(3400000 / (w * h)))
    canvas.width = Math.round(w * pixel)
    canvas.height = Math.round(h * pixel)
    ctx.setTransform(pixel, 0, 0, pixel, 0, 0)
    unit = min(h * 0.133, w * 0.182, 210)
    baseline = h * 0.49 + unit * 1.69
    scale = min((w * (0.81 - 0.2 * aspect)) / 982, h * 0.0015, 1.6)
    center = w / 2 - 205 * scale
    backdrop = ctx.createLinearGradient(0, 0, 0, h)
    backdrop.addColorStop(0, '#ffffff')
    backdrop.addColorStop(0.61, '#f7f8f9')
    backdrop.addColorStop(0.78, '#fcfcfd')
    backdrop.addColorStop(1, '#ffffff')
  }
  function rabbitX(t) {
    const start = w * (0.365 - 0.068 * aspect)
    const mid = w * (0.54 + 0.025 * aspect)
    const end = w + unit * 2.6
    const a = ramp(t, 0.43, 1.23)
    const b = ramp(t, 1.29, 2.29)
    return start + (mid - start) * mix(a, smooth(a, 0, 1), 0.48) + (end - mid) * b * b * (1.95 - 0.95 * b)
  }

  // The loose source characters fall at independent depth planes.
  function rain(t, opacity) {
    if (opacity < 0.01) return
    ctx.textBaseline = 'middle'
    ctx.textAlign = 'center'
    const size = min(16, max(10, w * 0.011))
    ctx.font = '500 ' + size + 'px Mono, monospace'
    for (const col of columns) {
      if (w < 650 && col.offset % 2) continue
      const px = col.x * w + (col.x - 0.5) * t * unit * 0.44 * col.depth
      const py = ((col.y + t * 0.15 * col.depth) % 1.3) * h * 0.75
      for (let i = 0; i < col.count; i++) {
        const y = py - i * (size + 3) * (0.78 + col.depth * 0.25)
        if (y < 0 || y > baseline) continue
        const brightness =
          (1 - i / col.count) * col.depth * opacity * (1 - smooth(y, baseline - unit, baseline))
        const code = (i * 7 + col.offset + Math.floor(t * col.depth * 8)) % symbols.length
        ctx.fillStyle = col.orange && !i ? '#ff561a' : '#161516'
        ctx.globalAlpha = brightness * (i ? 0.25 : 0.66)
        ctx.fillText(symbols[code], px, y)
      }
    }
    ctx.globalAlpha = 1
  }

  function trail(t) {
    const size = max(7.5, scale * 12)
    ctx.font = '570 ' + size + 'px Mono, monospace'
    ctx.textBaseline = 'middle'
    ctx.textAlign = 'center'
    for (const p of dots) {
      if (t < p.born || (w < 650 && p.index % 2)) continue
      const age = t - p.born
      const progress = ramp(t, p.born, p.arrival)
      const land = smooth(progress, 0.22, 1)
      const y = baseline - unit * (1.07 + p.lift * 0.86)
      const wobble = sin(PI * progress) * unit
      const px =
        mix(rabbitX(p.born) - unit * 1.04, center + p.x * scale, land) +
        wobble * (p.sx * 1.2 + 0.29 * cos(age * 7 + p.phase))
      const py = mix(y, h * 0.5 + p.y * scale, land) + wobble * (p.sy * 1.69 + 0.47 * sin(age * 4 + p.phase))
      const k = (p.index + Math.floor(age * 8)) % symbols.length
      ctx.globalAlpha = min(1, age * 7) * (0.37 + land * 0.63)
      ctx.fillStyle = p.orange && progress < 0.92 ? '#ff5520' : '#0f1013'
      ctx.fillText(symbols[k], px, py)
    }
    ctx.globalAlpha = 1
  }

  function portal(t) {
    const turn = smooth(t, 3.37, 4.32)
    const grow = ramp(t, 3.33, 4.34)
    const cx = mix(center, w / 2, turn)
    const maxScale = 1.33 * max(w / 128, h / 72)
    const z = scale * Math.pow(maxScale / scale, grow * grow)
    const aperture = smooth(t, 3.4, 3.79)
    ctx.save()
    ctx.translate(cx, h * 0.5)
    ctx.scale(z, z)
    if (t < 3.19) {
      ctx.beginPath()
      ctx.rect(-300, -55, 1010 * ramp(t, 2.4, 3.19), 110)
      ctx.clip()
    }
    ctx.translate(-286, -50)
    // Light sweeps over the ink as the camera crosses the O. A subtle
    // silver reflection keeps the aperture legible on a white hero.
    const polish = smooth(t, 3.7, 4.16)
    const dissolve = 1 - smooth(t, 4.16, 4.33)
    const ink = ctx.createLinearGradient(218, 8, 354, 92)
    for (const [offset, sheen] of [
      [0, 0.08],
      [0.32, 0.22],
      [0.53, 0.05],
      [0.83, 0.18],
      [1, 0.09],
    ]) {
      const density = mix(1, sheen, polish) * dissolve
      const silver = [16, 17, 19].map((v) => Math.round(mix(255, v, density)))
      ink.addColorStop(offset, `rgb(${silver.join(' ')})`)
    }
    ctx.fillStyle = ctx.strokeStyle = ink
    mark(ctx)
    if (aperture > 0) {
      ctx.beginPath()
      const s = aperture
      ctx.roundRect(286 - 64 * s, 50 - 36 * s, 128 * s, 72 * s, { x: 44 * s, y: 36 * s })
      ctx.globalCompositeOperation = 'destination-out'
      ctx.fillStyle = '#fff'
      ctx.fill()
    }
    ctx.restore()
  }
  function draw(t) {
    ctx.fillStyle = backdrop
    ctx.fillRect(0, 0, w, h)
    if (t > 3.33) {
      ctx.globalAlpha = smooth(t, 3.33, 3.96)
      ctx.fillStyle = '#fff'
      ctx.fillRect(0, 0, w, h)
      ctx.globalAlpha = 1
    }
    rain(t, 1 - smooth(t, 1.47, 2.96))
    if (t < 3.19) {
      ctx.save()
      if (t > 2.4) {
        const edge = center + scale * (-300 + 1010 * ramp(t, 2.4, 3.19))
        ctx.beginPath()
        ctx.rect(edge, 0, w - edge, h)
        ctx.clip()
      }
      trail(t)
      ctx.restore()
    }
    const landing = smooth(t, 1.08, 1.72)
    if (landing > 0 && landing < 1) {
      ctx.save()
      ctx.translate(rabbitX(1.15), baseline)
      ctx.strokeStyle = '#6e747c'
      for (const phase of [landing, landing - 0.22]) {
        if (phase <= 0) continue
        ctx.globalAlpha = 0.39 * (1 - phase)
        const rad = unit * (0.68 + phase * 2.3)
        ctx.beginPath()
        ctx.ellipse(0, 0, rad, rad * 0.135, 0, 0, PI * 2)
        ctx.stroke()
      }
      ctx.restore()
    }
    if (t < 2.29) drawRabbit(ctx, rabbitX(t), baseline, unit, t)
    if (t >= 2.4) portal(t)
  }
  resize()
  return { draw, resize }
}

function visited() {
  try {
    return sessionStorage.getItem(sessionKey) === '1'
  } catch {
    return false
  }
}

export function initPrelude({ reduced, onReveal }) {
  delete document.documentElement.dataset.prelude
  const dialog = document.getElementById('prelude')
  const replay = document.querySelector('[data-replay]')
  if (!dialog?.showModal || !window.Path2D || !Path2D.prototype.roundRect) {
    if (replay) replay.hidden = true
    onReveal()
    return
  }
  function start(repeat = false) {
    if (dialog.open) return
    if (repeat) window.scrollTo({ top: 0, behavior: 'instant' })
    const events = new AbortController()
    const { signal } = events
    let frame,
      watchdog,
      revealed = false
    function reveal() {
      if (revealed) return
      revealed = true
      onReveal()
    }
    function close() {
      if (signal.aborted) return
      events.abort()
      cancelAnimationFrame(frame)
      clearTimeout(watchdog)
      dialog.close()
      dialog.replaceChildren()
      reveal()
    }
    try {
      dialog.innerHTML = `<canvas aria-hidden="true"></canvas>
       <button class="skip-intro" type="button" autofocus>Pular abertura
         <svg viewBox="0 0 28 28" fill="none" stroke="currentColor" stroke-width="1.6" aria-hidden="true">
           <circle cx="14" cy="14" r="12" opacity=".16"/>
           <circle cx="14" cy="14" r="12" stroke="#ff5826" pathLength="1" stroke-dasharray="1" transform="rotate(-90 14 14)"/>
           <path d="m10 10 6 4-6 4Z" stroke-linejoin="round" fill="currentColor"/>
           <path d="M18 9v10"/>
         </svg>
       </button>`
      dialog.showModal()
      const skip = dialog.querySelector('button')
      const timer = skip.querySelector('circle[stroke]')
      const scene = stage(dialog.querySelector('canvas'))
      skip.addEventListener('click', close, { signal })
      dialog.addEventListener('cancel', close, { signal })
      dialog.addEventListener(
        'close',
        () => {
          if (!dialog.open) close()
        },
        { signal },
      )
      document.addEventListener(
        'visibilitychange',
        () => {
          if (document.hidden) close()
        },
        { signal },
      )
      reduced.addEventListener('change', close, { signal })
      window.addEventListener('wheel', close, { signal, passive: true })
      window.addEventListener('touchmove', close, { signal, passive: true })
      window.addEventListener('resize', scene.resize, { signal })
      window.addEventListener(
        'keydown',
        (event) => {
          if (['Escape', 'ArrowDown', 'PageDown', 'End', ' '].includes(event.key)) {
            event.preventDefault()
            close()
          }
        },
        { signal },
      )
      const started = performance.now()
      function tick(now) {
        const t = max(0, (now - started) / 1000)
        if (t >= 4.34) {
          close()
          return
        }
        timer.style.strokeDashoffset = 1 - t / 4.34
        skip.style.opacity = 1 - smooth(t, 3.81, 4.24)
        scene.draw(t)
        if (t > 3.72) reveal()
        frame = requestAnimationFrame(tick)
      }
      watchdog = setTimeout(close, 4900)
      tick(started)
      try {
        sessionStorage.setItem(sessionKey, '1')
      } catch {}
    } catch {
      close()
    }
  }

  replay?.addEventListener('click', () => start(true))
  if (reduced.matches || location.hash || scrollY > 0 || visited()) onReveal()
  else start()
}
