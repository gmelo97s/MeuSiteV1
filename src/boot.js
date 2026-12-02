// Entrada no estilo da cena do filme: quarto escuro, um monitor antigo que acorda,
// frases digitadas devagar que somem, o coelho branco pra clicar, toc-toc,
// e o mergulho na tela até o mundo branco. O logo se desenha e sobe para o topo.
import { $, $$, D, GL, mqMobile, coarse } from './util.js';
import { makeRain } from './rain.js';

const IW = 1672, IH = 941; // foto do quarto
const CRT = { x: 0.39, y: 0.225, w: 0.253, h: 0.335, cx: 0.516, cy: 0.392 };

export function boot(gsap, { done }) {
  const el = $('#boot');
  const html = D.documentElement;
  if (!el || html.classList.contains('reduce')) { el && el.remove(); done(true); return; }
  el.style.animation = 'none'; // o script carregou: a abertura não precisa do plano B

  let seen = false;
  try { seen = !!sessionStorage.getItem('codem-boot'); sessionStorage.setItem('codem-boot', '1'); } catch (e) {}

  const scene = $('#boot-scene');
  const crt = $('#boot-crt');
  const line = $('#boot-line');
  const on = $('.boot__on', crt);
  const crtRainCv = $('#boot-crtrain');
  const rabbit = $('#boot-rabbit');
  const hint = $('#boot-hint');
  const white = $('#boot-white');
  const logo = $('#boot-logo');
  const skip = $('#boot-skip');
  const rainCv = $('#boot-rain');
  const strokes = $$('.s', logo);
  const fills = $$('.f', logo);
  let rain = null, crtRain = null;

  // a foto cobre a tela inteira, centrada no monitor
  let W = 0, H = 0;
  function fit() {
    const vw = innerWidth, vh = innerHeight;
    const s = Math.max(vw / IW, vh / IH) * (mqMobile.matches ? 1 : 1.02);
    W = IW * s; H = IH * s;
    let left = vw / 2 - CRT.cx * W, top = vh / 2 - CRT.cy * H;
    left = Math.min(0, Math.max(vw - W, left)); top = Math.min(0, Math.max(vh - H, top));
    Object.assign(scene.style, { width: W + 'px', height: H + 'px', left: left + 'px', top: top + 'px' });
    crt.style.setProperty('--crt-fs', Math.round(CRT.w * W * 0.074) + 'px');
  }
  fit();
  addEventListener('resize', fit);

  strokes.forEach((p) => { const L = Math.ceil(p.getTotalLength ? p.getTotalLength() : 600) + 2; p.style.strokeDasharray = L; p.style.strokeDashoffset = L; });
  gsap.set(fills, { opacity: 0, scaleY: 0.2, transformOrigin: '50% 50%' });
  gsap.set($('.hd__logo'), { opacity: 0 });

  // digita devagar, letra por letra, com pequenas variações como no filme
  const type = (txt, per) => {
    const o = { n: 0 };
    return gsap.to(o, { n: txt.length, duration: txt.length * per, ease: 'none', onUpdate() { line.textContent = txt.slice(0, Math.round(o.n)); } });
  };
  const clear = () => { line.textContent = ''; };

  const tl = gsap.timeline();
  if (!seen) {
    tl.to(scene, { opacity: 1, duration: 1.4, ease: 'power1.out' }, 0)
      .fromTo(scene, { scale: 1 }, { scale: 1.14, duration: 10, ease: 'none' }, 0)
      .fromTo(on, { opacity: 0, scaleY: 0.02 }, { opacity: 1, scaleY: 1, duration: 0.35, ease: 'expo.out' }, 1.0)
      .add(type('Acorda...', 0.15), 1.5)
      .call(clear, null, 4.0)
      .add(type('Seu cliente está preso no celular...', 0.062), 4.3)
      .call(clear, null, 8.0)
      .add(type('Siga o coelho branco.', 0.075), 8.3)
      .call(showRabbit, null, 9.9);
  } else {
    tl.to(scene, { opacity: 1, duration: 0.6 }, 0)
      .set(scene, { scale: 1.1 }, 0)
      .fromTo(on, { opacity: 0 }, { opacity: 1, duration: 0.2 }, 0.3)
      .add(type('Siga o coelho branco.', 0.03), 0.5)
      .call(showRabbit, null, 1.25);
  }

  let waiting = false, wakeTimer = 0;
  function placeRabbit() {
    const r = crt.getBoundingClientRect();
    rabbit.style.left = (r.left + r.width * 0.76 - 38) + 'px';
    rabbit.style.top = (r.top + r.height * 0.66 - 38) + 'px';
  }
  function showRabbit() {
    tl.pause();
    gsap.killTweensOf(scene, 'scale');
    placeRabbit();
    waiting = true;
    rabbit.classList.add('is-on');
    gsap.fromTo(rabbit, { opacity: 0, x: 40, y: 10 }, { opacity: 1, x: 0, y: 0, duration: 0.7, ease: 'power2.out' });
    gsap.to(rabbit, { y: -10, duration: 0.32, ease: 'sine.inOut', yoyo: true, repeat: -1, delay: 0.7 });
    hint.textContent = (coarse ? 'Toque' : 'Clique') + ' no coelho branco para entrar';
    gsap.fromTo(hint, { opacity: 0, y: 10 }, { opacity: 1, y: 0, duration: 0.6 });
    wakeTimer = setTimeout(() => go(false), seen ? 1800 : 9000);
  }

  // toc, toc: duas batidas graves feitas na hora (o clique libera o som)
  function knock() {
    try {
      const AC = window.AudioContext || window.webkitAudioContext; if (!AC) return;
      const ac = new AC();
      [0, 0.2].forEach((dt) => {
        const t = ac.currentTime + dt;
        const o = ac.createOscillator(); const g = ac.createGain();
        o.type = 'sine'; o.frequency.setValueAtTime(140, t); o.frequency.exponentialRampToValueAtTime(55, t + 0.12);
        g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(0.9, t + 0.005); g.gain.exponentialRampToValueAtTime(0.0001, t + 0.18);
        o.connect(g).connect(ac.destination); o.start(t); o.stop(t + 0.2);
        const n = ac.createBufferSource(); const b = ac.createBuffer(1, ac.sampleRate * 0.06, ac.sampleRate); const d = b.getChannelData(0);
        for (let i = 0; i < d.length; i++) d[i] = (Math.random() * 2 - 1) * (1 - i / d.length);
        const f = ac.createBiquadFilter(); f.type = 'lowpass'; f.frequency.value = 900; const g2 = ac.createGain(); g2.gain.value = 0.5;
        n.buffer = b; n.connect(f).connect(g2).connect(ac.destination); n.start(t);
      });
      setTimeout(() => ac.close(), 1200);
    } catch (e) {}
  }

  let dived = false;
  function go(byUser) {
    if (dived) return; dived = true; waiting = false;
    clearTimeout(wakeTimer);
    gsap.killTweensOf(rabbit);
    gsap.to([rabbit, hint], { opacity: 0, duration: 0.3 });
    rabbit.classList.remove('is-on');
    gsap.to(skip, { opacity: 0, duration: 0.3 });
    if (byUser) knock();
    const r = crt.getBoundingClientRect();
    const cur = gsap.getProperty(scene, 'scale') || 1;
    const S = cur * (innerWidth * 1.25) / r.width * (innerHeight > innerWidth ? 1.6 : 1);
    crtRain = makeRain(crtRainCv, { size: 9, speed: 1.1, fade: 0.12 });
    rain = makeRain(rainCv, { size: mqMobile.matches ? 15 : 19, speed: 1.4 });
    const d = gsap.timeline({ onComplete: finish });
    d.add(type('Toc, toc.', 0.05), 0)
      .to(scene, { x: '+=10', duration: 0.05, yoyo: true, repeat: 5, ease: 'power1.inOut' }, 0.1)
      .call(() => crtRain.start(), null, 0.55)
      .to(crtRainCv, { opacity: 1, duration: 0.5 }, 0.55)
      .to(line, { opacity: 0, duration: 0.3 }, 0.7)
      .to(scene, { scale: S, duration: 1.15, ease: 'power3.in' }, 0.6)
      .call(() => { rain.start(); }, null, 1.5)
      .to(rainCv, { opacity: 1, duration: 0.25 }, 1.5)
      .set(scene, { opacity: 0 }, 1.75)
      .call(() => crtRain.stop(), null, 1.75)
      .to(rain.o, { speed: 2.8, duration: 0.6, ease: 'power2.in' }, 1.8)
      .fromTo(white, { opacity: 0, clipPath: 'circle(0% at 50% 50%)' }, { opacity: 1, clipPath: 'circle(75% at 50% 50%)', duration: 0.85, ease: 'expo.in' }, 2.0)
      .set(white, { clipPath: 'none' })
      .call(() => { rain.stop(); el.style.background = '#fff'; }, null, '>')
      .set(logo, { opacity: 1 }, '<')
      .to(strokes, { strokeDashoffset: 0, duration: 0.75, ease: 'power3.inOut', stagger: 0.09 }, '<')
      .to(fills, { opacity: 1, scaleY: 1, duration: 0.45, ease: 'back.out(2)', stagger: 0.08 }, '<0.3')
      .add(fly(), '>0.15');
  }

  function fly() {
    return gsap.timeline()
      .call(() => D.getElementById('hd').classList.add('is-on'))
      .to(logo, { duration: 0.85, ease: 'expo.inOut', x: () => target().x, y: () => target().y, scale: () => target().s })
      .to(el, { backgroundColor: 'rgba(255,255,255,0)', duration: 0.5, ease: 'none' }, 0.25)
      .to(white, { opacity: 0, duration: 0.5, ease: 'none' }, 0.25)
      .call(() => done(false), null, 0.3);
  }
  function target() {
    const hl = $('.hd__logo svg').getBoundingClientRect();
    const r = logo.getBoundingClientRect();
    const cur = gsap.getProperty(logo, 'scale') || 1;
    const w0 = r.width / cur;
    const s = (hl.width / 982) / (w0 / 998);
    const x0 = r.left - gsap.getProperty(logo, 'x');
    const y0 = r.top - gsap.getProperty(logo, 'y');
    return { s, x: hl.left - (8 * w0 / 998) * s - x0, y: hl.top - (8 * w0 / 998) * s - y0 };
  }

  let gone = false;
  function finish() {
    if (gone) return; gone = true;
    gsap.set($('.hd__logo'), { opacity: 1 });
    el.remove();
  }

  rabbit.addEventListener('click', () => go(true));
  skip.addEventListener('click', () => { tl.kill(); go(true); });
  addEventListener('keydown', function k(e) {
    if (gone) return removeEventListener('keydown', k);
    if (waiting && (e.key === 'Enter' || e.key === ' ')) { e.preventDefault(); go(true); }
    if (e.key === 'Escape') { tl.kill(); go(false); }
  });
  addEventListener('resize', () => { if (waiting) placeRabbit(); rain && rain.running && rain.resize(); });
}
