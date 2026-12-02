// A escolha: a cena das pílulas montada como no storyboard (abertura A1-A3,
// caminho azul B1-B3 e vermelho V1-V3, com os mesmos tempos), em primeira pessoa.
// Os planos com pessoas aparecem "vistos em código", como a Matrix enxerga a sala:
// dá pra reconhecer as poltronas e o copo, mas ninguém fica identificável.
import { $, $$, D, GL, mqMobile, coarse, isReduce, whileSeen } from './util.js';

const IW = 1672, IH = 941;
const SHOT = {
  a1: { glyph: '/media/g-a1.png', fx: 0.5 },
  a3: { img: '/media/pill-palms.webp', fx: 0.41 },
  b1: { img: '/media/pill-blue.webp', fx: 0.35 },
  b2: { glyph: '/media/g-b2.png', fx: 0.5 },
  b3: { img: '/media/crt.webp', fx: 0.52 },
  v2: { img: '/media/pill-red.webp', fx: 0.62 },
  v3: { glyph: '/media/g-v3.png', fx: 0.62 }
};

// desenha a imagem como letras verdes caindo (visão em código)
function makeGlyph(canvas) {
  const ctx = canvas.getContext('2d');
  const CH = '0123456789ﾊﾐﾋｰｳｼﾅﾓﾆｻﾜﾂｵﾘｱﾎﾃﾏｹﾒｴｶｷﾑﾕﾗｾﾈｽﾀﾇﾍ:."=*+-<>';
  const LV = 9;
  const grids = {};
  let g = null, gw = 0, gh = 0, cells = null, heads = null, atlas = null, cs = 0, raf = 0, on = false, last = 0;
  async function prep(url) {
    if (grids[url]) return grids[url];
    const img = new Image(); img.src = url; await img.decode();
    const c = D.createElement('canvas'); c.width = img.width; c.height = img.height;
    const x = c.getContext('2d'); x.drawImage(img, 0, 0);
    const d = x.getImageData(0, 0, img.width, img.height).data;
    const b = new Float32Array(img.width * img.height);
    for (let i = 0; i < b.length; i++) b[i] = d[i * 4] / 255;
    // as cenas são escuras: estica o contraste pra sala aparecer em código
    const s = Array.from(b).sort((x, y) => x - y);
    const lo = s[Math.floor(s.length * 0.03)], hi = s[Math.floor(s.length * 0.995)] || 1;
    for (let i = 0; i < b.length; i++) b[i] = Math.pow(Math.min(1, Math.max(0, (b[i] - lo) / Math.max(0.05, hi - lo))), 0.75);
    return (grids[url] = { b, w: img.width, h: img.height });
  }
  function build() {
    const r = canvas.getBoundingClientRect();
    const dpr = Math.min(devicePixelRatio || 1, 1.5);
    canvas.width = Math.round(r.width * dpr); canvas.height = Math.round(r.height * dpr);
    cs = canvas.width / gw;
    // atlas: cada letra em cada nível de brilho, desenhada uma vez só
    atlas = D.createElement('canvas'); atlas.width = Math.ceil(cs) * CH.length; atlas.height = Math.ceil(cs) * LV;
    const a = atlas.getContext('2d');
    a.font = `600 ${Math.round(cs * 0.92)}px "Geist Mono", ui-monospace, monospace`; a.textAlign = 'center'; a.textBaseline = 'middle';
    for (let l = 0; l < LV; l++) {
      const k = (l + 1) / LV;
      a.fillStyle = l === LV - 1 ? '#e8ffee' : `rgba(${Math.round(30 + 60 * k)},255,${Math.round(80 + 60 * k)},${0.15 + 0.85 * k})`;
      for (let c = 0; c < CH.length; c++) a.fillText(CH[c], c * Math.ceil(cs) + cs / 2, l * Math.ceil(cs) + cs / 2);
    }
    cells = new Uint8Array(gw * gh).map(() => (Math.random() * CH.length) | 0);
    heads = Float32Array.from({ length: gw }, () => Math.random() * gh * 2 - gh);
  }
  function frame(t) {
    raf = requestAnimationFrame(frame);
    if (t - last < 40) return; last = t;
    ctx.fillStyle = '#000'; ctx.fillRect(0, 0, canvas.width, canvas.height);
    const cw = Math.ceil(cs);
    for (let x = 0; x < gw; x++) {
      heads[x] += 0.45 + (x % 5) * 0.08; if (heads[x] > gh + 12) heads[x] = -Math.random() * gh;
      for (let y = 0; y < gh; y++) {
        const i = y * gw + x;
        let b = g.b[i];
        const dh = heads[x] - y;
        if (dh >= 0 && dh < 7) b = Math.min(1, b + (1 - dh / 7) * 0.35 * (0.3 + b));
        if (b < 0.07) continue;
        if (Math.random() < 0.02) cells[i] = (Math.random() * CH.length) | 0;
        const l = Math.min(LV - 1, Math.floor(Math.pow(b, 0.8) * LV));
        ctx.drawImage(atlas, cells[i] * cw, l * cw, cw, cw, x * cs, y * cs, cs + 0.5, cs + 0.5);
      }
    }
  }
  return {
    async show(url) { g = await prep(url); gw = g.w; gh = g.h; build(); if (!on) { on = true; last = 0; raf = requestAnimationFrame(frame); } },
    stop() { on = false; cancelAnimationFrame(raf); },
    resize() { if (g) build(); },
    prep
  };
}

export function pills(gsap) {
  const cine = $('#cine');
  const view = $('#cine-view');
  const img = $('#cine-img');
  const cv = $('#cine-glyph');
  const sub = $('#cine-sub');
  const you = $('#cine-you');
  const hb = $('#pill-hot-blue'), hr = $('#pill-hot-red');

  // moldura com o tamanho da imagem: a foto, o código e os pontos clicáveis andam juntos
  const frame = D.createElement('div'); frame.className = 'cine__frame';
  view.prepend(frame);
  [img, cv, hb, hr, you].forEach((e) => frame.appendChild(e));
  let fx = 0.5;
  function layout() {
    const vw = innerWidth, vh = innerHeight, mob = mqMobile.matches || vw / vh < 1;
    let w, h, left, top;
    if (mob) { w = vw * 1.5; h = w * IH / IW; left = vw / 2 - fx * w; left = Math.min(0, Math.max(vw - w, left)); top = vh * 0.36 - h / 2; }
    else { const s = Math.max(vw / IW, vh / IH); w = IW * s; h = IH * s; left = vw / 2 - fx * w; left = Math.min(0, Math.max(vw - w, left)); top = (vh - h) / 2; }
    Object.assign(frame.style, { width: w + 'px', height: h + 'px', left: left + 'px', top: top + 'px' });
    cine.classList.toggle('is-tall', mob);
  }
  layout();
  const glyph = makeGlyph(cv);
  addEventListener('resize', () => { layout(); glyph.resize(); });

  // pré-carrega as fotos e as grades de código
  const pre = () => { Object.values(SHOT).forEach((s) => { if (s.img) { const i = new Image(); i.src = s.img; } else glyph.prep(s.glyph); }); };

  let cur = null;
  async function show(k, { dissolve = 0 } = {}) {
    const s = SHOT[k]; cur = k; fx = s.fx; layout();
    gsap.set(frame, { scale: 1, transformOrigin: '50% 50%' });
    if (s.img) {
      if (img.getAttribute('src') !== s.img) { img.src = s.img; try { await img.decode(); } catch (e) {} }
      if (dissolve) { gsap.fromTo(img, { opacity: 0 }, { opacity: 1, duration: dissolve }); gsap.to(cv, { opacity: 0, duration: dissolve, onComplete: () => glyph.stop() }); }
      else { gsap.set(img, { opacity: 1 }); gsap.set(cv, { opacity: 0 }); glyph.stop(); }
    } else {
      await glyph.show(s.glyph);
      gsap.set(cv, { opacity: 1 }); gsap.set(img, { opacity: 0 });
    }
  }
  const zoom = (from, to, dur, origin = '50% 50%') => gsap.fromTo(frame, { scale: from, transformOrigin: origin }, { scale: to, duration: dur, ease: 'none' });
  const say = (t) => { sub.textContent = t; if (t) gsap.fromTo(sub, { opacity: 0, y: 8 }, { opacity: 1, y: 0, duration: 0.4 }); };
  const state = (s) => { cine.classList.remove('is-choose', 'is-blue', 'is-red'); if (s) cine.classList.add(s); };

  let run = 0;
  const wait = (ms, id) => new Promise((r) => setTimeout(() => r(id === run), ms));

  async function opening() {
    const id = ++run; state(null); say('');
    await show('a1'); zoom(1, 1.03, 1.2); say('Toda escolha tem um momento como este.');
    if (!(await wait(1200, id))) return;
    await show('a1'); zoom(1.55, 1.6, 0.9, '74% 42%'); gsap.fromTo(you, { opacity: 0 }, { opacity: 1, duration: 0.2 }); say('Você.');
    if (!(await wait(900, id))) return;
    gsap.set(you, { opacity: 0 });
    await show('a3'); zoom(1.02, 1, 0.6); say('');
    if (!(await wait(600, id))) return;
    choose();
  }
  function choose() {
    run++; state('is-choose'); say('A escolha é sua. Toque numa das pílulas.');
    gsap.set(frame, { scale: 1 });
    gsap.fromTo('#cine-choose > *', { opacity: 0, y: 20 }, { opacity: 1, y: 0, duration: 0.5, stagger: 0.08, ease: 'expo.out' });
  }
  async function blue() {
    const id = ++run; state(null); say('');
    await show('b1'); zoom(1, 1.05, 0.75, '30% 62%');
    if (!(await wait(750, id))) return;
    await show('b2'); zoom(1.03, 1, 0.9);
    if (!(await wait(900, id))) return;
    await show('b3', { dissolve: 0.18 });
    if (!(await wait(750, id))) return;
    state('is-blue');
    gsap.fromTo('#cine-end-blue > *', { opacity: 0, y: 24 }, { opacity: 1, y: 0, duration: 0.6, stagger: 0.12, ease: 'expo.out' });
  }
  async function red() {
    const id = ++run; state(null); say('');
    await show('a3'); zoom(1, 1.04, 0.65, '69% 63%');
    if (!(await wait(650, id))) return;
    await show('v2'); zoom(1, 1.05, 0.75, '62% 44%');
    if (!(await wait(750, id))) return;
    await show('v3'); zoom(1, 1.02, 3, '62% 50%');
    if (!(await wait(1000, id))) return;
    state('is-red');
    gsap.fromTo('#cine-end-red > *', { opacity: 0, y: 24 }, { opacity: 1, y: 0, duration: 0.6, stagger: 0.12, ease: 'expo.out' });
  }

  [hb, $('#pick-blue')].forEach((b) => b.addEventListener('click', blue));
  [hr, $('#pick-red')].forEach((b) => b.addEventListener('click', red));
  $$('[data-back]', cine).forEach((b) => b.addEventListener('click', async () => { await show('a3'); choose(); }));

  if (isReduce()) { pre(); show('a3').then(choose); return; }
  let started = false;
  whileSeen(cine, () => { pre(); if (!started) { started = true; opening(); } else if (cur && SHOT[cur].glyph) glyph.show(SHOT[cur].glyph); }, () => glyph.stop(), { threshold: 0.55 });
  setTimeout(pre, 4000);
}
