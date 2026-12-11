// Project one tilted ring in two passes, with the suit between them.
// Its front arc approaches the camera faster than the stars behind it.
export function orbitLayer(rear, front) {
  const back = rear.getContext('2d')
  const near = front.getContext('2d')
  let width, height, radius, compact
  function resize() {
    width = front.clientWidth
    height = front.clientHeight
    const ratio = Math.min(devicePixelRatio, 1.4)
    front.width = width * ratio
    front.height = height * ratio
    near.setTransform(ratio, 0, 0, ratio, 0, 0)
    compact = width <= 740
    radius = compact ? Math.min(width * 0.54, height * 0.275) : Math.min(width * 0.27, height * 0.47)
  }
  resize()
  return {
    resize,
    draw(t, x, y, scroll, code) {
      near.clearRect(0, 0, width, height)
      const cx = width * (compact ? 0.54 : 0.766) + x * 7
      const cy = height * ((compact ? 0.48 : 0.52) - scroll * 0.1) + y * 9
      const angle = -0.37 + Math.sin(t * 0.23) * 0.055 - x * 0.066 - scroll * 0.51
      const tilt = 0.315 + 0.07 * y + 0.125 * scroll
      const ca = Math.cos(angle),
        sa = Math.sin(angle)
      const scale = radius * (1 + 0.67 * scroll)
      const brightness = Math.min(1, 0.56 + scroll * 2.6 + (code ? 0.56 : 0))
      const phase = 2.72 - t * 0.32 - scroll * 3.15
      const tau = Math.PI * 2
      for (const ctx of [back, near]) {
        const start = ctx === back ? Math.PI : 0
        ctx.save()
        ctx.translate(cx, cy)
        ctx.rotate(angle)
        ctx.lineWidth = 0.82
        ctx.strokeStyle = '#545459'
        ctx.globalAlpha = brightness * 0.53
        ctx.beginPath()
        const project = (a) => {
          const z = Math.sin(a)
          const perspective = 1 / (1 - z * 0.29)
          const u = scale * Math.cos(a) * perspective
          const v = scale * tilt * z * perspective
          const dx = perspective * z * x * 16
          const dy = perspective * z * y * 13
          return [u + ca * dx + sa * dy, v + ca * dy - sa * dx]
        }
        for (let j = 0; j <= 84; j++) ctx.lineTo(...project(start + (Math.PI * j) / 84))
        ctx.stroke()
        for (let j = 0; j < 32; j++) {
          const a = (phase + j * 0.027) % tau
          if (Math.sin(a) > 0 !== (ctx === near)) continue
          const [u, v] = project(a)
          ctx.globalAlpha = brightness ** 0.58 * (1 - j / 32)
          ctx.fillStyle = '#cc4e23'
          ctx.beginPath()
          ctx.arc(u, v, j === 0 ? 2.7 : 1.04 - j * 0.025, 0, tau)
          ctx.fill()
          if (j === 0) {
            const light = ctx.createRadialGradient(u, v, 0, u, v, 20)
            light.addColorStop(0, '#fff5ec')
            light.addColorStop(0.15, '#ff6828')
            light.addColorStop(1, '#ff4e0000')
            ctx.fillStyle = light
            ctx.fillRect(u - 20, v - 20, 40, 40)
          }
        }
        ctx.restore()
      }
    },
  }
}
