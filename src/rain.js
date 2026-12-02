// Chuva de código num canvas. Usada na entrada, dentro do celular e no rodapé.
const GLYPHS = 'ｱｲｳｴｵｶｷｸｹｺｻｼｽｾｿﾀﾁﾂﾃﾄﾅﾆﾇﾈﾉﾊﾋﾌﾍﾎﾏﾐﾑﾒﾓﾔﾕﾖﾗﾘﾙﾚﾛﾜﾝ012345789Z:.=*+-<>¦|';

export function makeRain(canvas, opts = {}) {
  const o = {
    size: 18,        // tamanho da letra em px
    speed: 1,        // células por quadro (a 60 fps)
    fade: 0.085,     // quanto o rastro some a cada quadro
    color: '0,255,65',
    head: '#e9ffee',
    bg: '0,0,0',
    alpha: 1,
    ...opts
  };
  const ctx = canvas.getContext('2d');
  const dpr = Math.min(window.devicePixelRatio || 1, 2);
  let W = 0, H = 0, cols = 0, drops = [], vel = [], prev = [], raf = 0, last = 0, on = false;

  function size() {
    const r = canvas.getBoundingClientRect();
    W = Math.max(1, Math.round(r.width));
    H = Math.max(1, Math.round(r.height));
    canvas.width = Math.round(W * dpr);
    canvas.height = Math.round(H * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    cols = Math.ceil(W / o.size) + 1;
    drops = Array.from({ length: cols }, () => -Math.random() * (H / o.size) * 1.2);
    vel = Array.from({ length: cols }, () => 0.35 + Math.random() * 0.75);
    prev = Array.from({ length: cols }, () => '');
    ctx.fillStyle = `rgb(${o.bg})`;
    ctx.fillRect(0, 0, W, H);
  }

  function frame(t) {
    raf = requestAnimationFrame(frame);
    const k = Math.min(3, (t - (last || t)) / 16.7 || 1);
    last = t;
    ctx.fillStyle = `rgba(${o.bg},${o.fade * k})`;
    ctx.fillRect(0, 0, W, H);
    ctx.font = `500 ${o.size}px "Geist Mono", ui-monospace, monospace`;
    ctx.textBaseline = 'top';
    for (let i = 0; i < cols; i++) {
      const before = Math.floor(drops[i]);
      drops[i] += vel[i] * o.speed * k;
      const cell = Math.floor(drops[i]);
      if (cell === before) continue;
      const x = i * o.size;
      // a letra de antes vira verde e a cabeça da coluna fica clara
      if (prev[i]) {
        ctx.fillStyle = `rgba(${o.color},${o.alpha})`;
        ctx.fillText(prev[i], x, (cell - 1) * o.size);
      }
      const ch = GLYPHS[(Math.random() * GLYPHS.length) | 0];
      ctx.fillStyle = o.head;
      ctx.globalAlpha = o.alpha;
      ctx.fillText(ch, x, cell * o.size);
      ctx.globalAlpha = 1;
      prev[i] = ch;
      if (cell * o.size > H && Math.random() > 0.96) { drops[i] = -Math.random() * 8; prev[i] = ''; }
    }
  }

  const api = {
    o,
    start() { if (on) return; on = true; if (!W) size(); last = 0; raf = requestAnimationFrame(frame); },
    stop() { on = false; cancelAnimationFrame(raf); },
    resize() { size(); },
    get running() { return on; }
  };
  size();
  return api;
}
