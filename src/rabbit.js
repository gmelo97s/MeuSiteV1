// Folded porcelain hare. The profiles are rings in model space, with the
// long axis pointing down the runway. All joints move before projection.
const { PI, sin, cos, min, max } = Math
const clamp = (x) => max(0, min(1, x))
const range = (a, b, x) => clamp((x - a) / (b - a))
const ease = (x) => x * x * (3 - 2 * x)
const step = (a, b, t) => ease(range(a, b, t))
const pulse = (a, b, t) => sin(PI * range(a, b, t))
const tau = 2 * PI
const bounce = (a, b, t) => {
  const v = range(a, b, t)
  return 4 * v * (1 - v)
}

export function gait(t) {
  const first = bounce(0.51, 1.12, t),
    second = bounce(1.39, 2.12, t)
  const rise = first + second * 1.23
  const stretch = pulse(0.5, 1.14, t) + pulse(1.38, 2.14, t)
  const crouch = pulse(0.23, 0.61, t) + 0.88 * pulse(1.06, 1.46, t)
  const leg = pulse(0.44, 0.92, t) + pulse(1.34, 1.92, t)
  const pitch =
    0.19 * (pulse(0.4, 0.83, t) + pulse(1.29, 1.77, t)) - 0.2 * (pulse(0.83, 1.14, t) + pulse(1.77, 2.1, t))
  return { rise, stretch, crouch, leg, pitch }
}

const body = [
  [-1.31, 0.79, 0.105, 0.12],
  [-1.21, 0.75, 0.47, 0.4],
  [-0.94, 0.8, 0.72, 0.61],
  [-0.56, 0.88, 0.77, 0.64],
  [-0.16, 0.89, 0.69, 0.55],
  [0.23, 0.95, 0.59, 0.48],
  [0.53, 1.02, 0.515, 0.43],
  [0.73, 1.14, 0.39, 0.36],
  [0.87, 1.25, 0.16, 0.23],
]
const skull = [
  [-0.605, -0.02, 0.2, 0.19],
  [-0.49, 0.02, 0.42, 0.345],
  [-0.24, 0.02, 0.547, 0.487],
  [0.038, 0.003, 0.544, 0.5],
  [0.27, -0.032, 0.444, 0.426],
  [0.45, -0.104, 0.285, 0.33],
  [0.6, -0.14, 0.182, 0.211],
  [0.68, -0.13, 0.09, 0.09],
]
const lobe = [
  [0, 0, 0.092, 0.116],
  [0.26, 0.015, 0.123, 0.163],
  [0.63, 0.048, 0.152, 0.204],
  [1.04, 0.073, 0.115, 0.176],
  [1.36, 0.075, 0.069, 0.101],
  [1.51, 0.056, 0.014, 0.016],
]

function xyz(x, y, z) {
  return [x, y, z]
}
function ball(at, x, y, z, w, h, d, angle = 0, n = 8) {
  const c = cos(angle),
    s = sin(angle)
  const map = (a, b, g) => at(x + a * c - b * s, y + a * s + b * c, z + g)
  return {
    profile: [
      [-w, 0, 0.004, 0.004],
      [-w * 0.73, 0, h * 0.71, d * 0.71],
      [0, 0, h, d],
      [w * 0.73, 0, h * 0.71, d * 0.71],
      [w, 0, 0.004, 0.004],
    ],
    map,
    n,
  }
}

export function drawRabbit(ctx, x, y, unit, t) {
  const { rise, stretch, crouch, leg, pitch } = gait(t)
  const look = 1 - step(0.13, 0.54, t) + 0.36 * pulse(1.03, 1.44, t)
  const yaw = 0.42 + 0.12 * look - 0.24 * stretch
  const ca = cos(yaw),
    sa = sin(yaw),
    ce = cos(0.13),
    se = sin(0.13)
  const triangles = []
  const project = ([a, b, c]) => {
    const u = a * ca - c * sa,
      v = a * sa + c * ca
    const z = v * ce + b * se
    const f = 1 / (1 - z * 0.032)
    return [u * f, (b * ce - v * se) * f, z]
  }

  function face(a, b, c, color) {
    const u = b[0] - a[0],
      v = b[1] - a[1],
      w = b[2] - a[2]
    const r = c[0] - a[0],
      s = c[1] - a[1],
      g = c[2] - a[2]
    const nz = u * s - v * r
    if (nz <= 0) return
    const nx = v * g - w * s,
      ny = w * r - u * g
    const inv = 1 / Math.sqrt(nx * nx + ny * ny + nz * nz)
    const key = (0.36 * nx + 0.79 * ny + 0.47 * nz) * inv
    const fill = (-0.72 * nx + 0.2 * ny + 0.29 * nz) * inv
    const shade = clamp(0.43 + 0.53 * key + 0.22 * max(0, fill))
    const rim = (1 - nz * inv) ** 3
    const top = clamp((a[1] + b[1] + c[1]) * 0.6)
    const light = (shade * 0.94 + 0.13 * rim) * (0.65 + 0.35 * top)
    let paint
    if (color === 'eye') {
      const v = 5 + Math.floor(23 * light)
      paint = `rgb(${v} ${v + 1} ${v + 4})`
    } else if (color === 'peach') {
      const v = Math.floor(light * 70)
      paint = `rgb(${min(251, 197 + v)} ${151 + v} ${134 + v})`
    } else if (color === 'nose') paint = '#7a5145'
    else if (color) paint = color
    else {
      const v = min(255, Math.floor(154 + 113 * light))
      const cool = Math.floor(8 * (1 - light))
      paint = `rgb(${v - cool} ${v} ${min(255, v + cool)})`
    }
    triangles.push([a, b, c, paint, a[2] + b[2] + c[2]])
  }
  function shell({ profile, map, n = 10 }, color) {
    let prev
    for (let i = 0; i < profile.length; i++) {
      const [a, b, h, d] = profile[i]
      const ring = []
      for (let j = 0; j < n; j++) {
        const angle = (tau * (j + (i % 2) * 0.44)) / n
        ring.push(project(map(a, b + h * cos(angle), d * sin(angle))))
      }
      if (prev)
        for (let j = 0; j < n; j++) {
          const k = (j + 1) % n
          const lining = profile === lobe && i >= 2 && i < 5 && (j === 3 || j === 4)
          face(prev[j], prev[k], ring[j], lining ? 'peach' : color)
          face(prev[k], ring[k], ring[j], lining && i < 4 ? 'peach' : color)
        }
      prev = ring
    }
  }

  const fur = (...v) => shell(ball(...v))
  const cp = cos(pitch),
    sp = sin(pitch)
  const trunk = (x, y, z) => {
    x *= 1 + 0.16 * stretch - 0.13 * crouch
    y -= 0.215 * crouch * clamp(y - 0.04)
    return xyz(x * cp - (y - 0.86) * sp, 0.86 + x * sp + (y - 0.86) * cp, z)
  }
  const [hx, hy, hz] = trunk(
    0.952 + 0.12 * stretch,
    1.505 + 0.082 * look + 0.022 * sin(8 * t) - 0.14 * stretch - 0.12 * crouch,
    0,
  )
  const rotation = 0.36 * look
  const nod = 0.06 * look + pitch - 0.08 * crouch
  const head = (x, y, z) => {
    const a = x * cos(nod) - y * sin(nod)
    return xyz(
      hx + a * cos(rotation) - z * sin(rotation),
      hy + x * sin(nod) + y * cos(nod),
      hz + a * sin(rotation) + z * cos(rotation),
    )
  }
  shell({ profile: body, map: trunk, n: 12 })
  fur(trunk, -1.33, 1.135 - 0.12 * crouch, 0.02, 0.286, 0.26, 0.242, -0.44, 9)
  for (const side of [-1, 1]) {
    // Hindquarters, shank and foot fold forward on landing.
    const k = 0.42 * side
    fur(trunk, -0.765, 0.674, k, 0.666, 0.618, 0.38, 0.23, 10)
    fur(trunk, -0.78 - 0.25 * leg, 0.345 + 0.04 * crouch, k, 0.512, 0.243, 0.22, 0.36)
    const foot = 0.02 + 0.09 * leg
    fur(xyz, -0.63 - 0.9 * leg, 0.132 + foot * stretch, k, 0.48 + 0.14 * leg, 0.125, 0.189, 0.02 + 0.12 * leg)
    // Foreleg is planted first. Shoulder and elbow follow the arc.
    const stride = 0.18 * side * stretch
    const armPitch = -1.42 + 0.91 * leg - 0.36 * pulse(0.93, 1.12, t)
    const joint = trunk(0.364, 0.97, 0.279 * side)
    const wristX = joint[0] + 0.84 * cos(armPitch) + stride
    const wristY = max(0.15, joint[1] + 0.84 * sin(armPitch))
    const midX = (joint[0] + wristX) / 2,
      midY = (joint[1] + wristY) / 2
    fur(xyz, midX, midY, 0.289 * side, 0.51 - 0.08 * crouch, 0.173, 0.152, armPitch)
    fur(xyz, wristX + 0.12, wristY - 0.036, 0.296 * side, 0.298, 0.103, 0.146, -0.18 * stretch)
  }
  shell({ map: head, profile: skull, n: 12 })
  for (const side of [-1, 1]) {
    const fold =
      0.2 +
      0.24 * side +
      0.67 * stretch +
      0.22 * crouch +
      0.09 * sin(11 * t + side) +
      0.19 * pulse(0.07, 0.32, t) * side
    const ear = (x, y, z) =>
      head(
        -0.253 - x * sin(fold) - y * cos(fold),
        0.335 + x * cos(fold) - y * sin(fold),
        0.168 * side + z + 0.119 * side * x,
      )
    shell({ map: ear, profile: lobe, n: 8 })
    // The inner lining shares the folds and vertices of the ear.
    if (side < 0) continue
    const blink = 1 - 0.94 * pulse(0.273, 0.361, t)
    shell(ball(head, 0.22, 0.044, 0.454 * side, 0.069, 0.083 * blink, 0.049, 0, 9), 'eye')
    if (blink > 0.6) shell(ball(head, 0.232, 0.071, 0.49 * side, 0.02, 0.018, 0.014, 0, 5), '#fff')
  }
  shell(ball(head, 0.679, -0.107, 0.0, 0.04, 0.049, 0.091, 0, 6), 'nose')

  ctx.save()
  ctx.translate(x, y)
  ctx.scale(unit, -unit)
  const alpha = 1 - 0.46 * rise
  for (const [width, height, opacity, a, b] of [
    [1.95, 0.25, 0.3, 0, 0],
    [1.13, 0.111, 0.38, -0.32, 0.0],
    [0.45, 0.059, 0.22, 0.54, -0.011],
  ]) {
    ctx.save()
    ctx.translate(a, b)
    ctx.scale(width + 0.12 * rise, height + 0.08 * rise)
    const gradient = ctx.createRadialGradient(0, 0, 0, 0, 0, 1)
    gradient.addColorStop(0, `rgba(22,19,16,${opacity * alpha * alpha})`)
    gradient.addColorStop(1, 'rgba(42,41,41,0)')
    ctx.fillStyle = gradient
    ctx.fillRect(-1, -1, 2, 2)
    ctx.restore()
  }
  ctx.translate(0, rise * 0.86)
  triangles.sort((a, b) => a[4] - b[4])
  ctx.lineJoin = 'round'
  ctx.lineWidth = 0.85 / unit
  for (const [a, b, c, paint] of triangles) {
    ctx.fillStyle = ctx.strokeStyle = paint
    ctx.beginPath()
    ctx.moveTo(a[0], a[1])
    ctx.lineTo(b[0], b[1])
    ctx.lineTo(c[0], c[1])
    ctx.closePath()
    ctx.fill()
    ctx.stroke()
  }
  ctx.restore()
}
