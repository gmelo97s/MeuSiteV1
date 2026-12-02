// Formulário: a sala do Arquiteto. Uma parede curva de monitores num branco infinito;
// cada resposta leva a pessoa mais fundo e acende mais telas com o nome do negócio dela.
import { $, $$, D, PHONE, GL, mqMobile, isReduce } from './util.js';

export function form(gsap, lenis, onOpen) {
  const qf = $('#qf'), f = $('#qf-form'), steps = $$('.qf__step', qf), prog = $('#qf-prog'), back = $('#qf-back'), lvl = $('#qf-lvl');
  const nome = $('#qf-nome'), insta = $('#qf-insta'), bubble = $('#qf-bubble'), send = $('#qf-send');
  const room = $('#qf-room');
  const data = { nome: '', tipo: '', insta: '' };
  let cur = 0, last = null, mons = [], walls = null, drift = null;
  const msg = () => 'Olá! Quero ver a prévia do meu site.\nNegócio: ' + data.nome + '\nTipo: ' + (data.tipo || 'não informado') + '\nInstagram: ' + (data.insta || 'ainda não tenho');
  const noise = (n) => Array.from({ length: n }, () => GL[(Math.random() * GL.length) | 0]).join('');

  function build() {
    if (walls) return;
    walls = D.createElement('div'); walls.className = 'qf__walls'; room.appendChild(walls);
    const mob = mqMobile.matches;
    const R = mob ? 560 : 980, COLS = mob ? 9 : 15, ROWS = mob ? 7 : 5, SPAN = mob ? 150 : 160, H = mob ? 96 : 132;
    for (let r = 0; r < ROWS; r++) for (let c = 0; c < COLS; c++) {
      const m = D.createElement('div'); m.className = 'mon';
      const a = (-SPAN / 2) + (SPAN / (COLS - 1)) * c;
      m.style.transform = `rotateY(${a}deg) translateZ(${-R}px) translateY(${(r - (ROWS - 1) / 2) * H}px)`;
      m.textContent = noise(18);
      walls.appendChild(m); mons.push(m);
    }
    mons.sort(() => Math.random() - 0.5);
  }
  function light(frac, text) {
    const n = Math.round(mons.length * frac);
    mons.forEach((m, i) => {
      if (i < n) { m.classList.add('is-lit'); m.textContent = text; }
      else { m.classList.remove('is-lit'); m.textContent = noise(18); }
    });
  }
  function deeper(i) {
    if (!walls || isReduce()) return;
    gsap.to(walls, { z: [0, 260, 480, 700][i], rotationY: [0, -3, 3, 0][i], duration: 1.4, ease: 'expo.inOut' });
  }

  function go(i, dir = 1) {
    const b = steps[i];
    steps.forEach((s) => { s.classList.toggle('is-on', s === b); s.inert = s !== b; });
    if (!isReduce()) gsap.fromTo(b, { opacity: 0, y: 40 * dir, scale: 0.97 }, { opacity: 1, y: 0, scale: 1, duration: 0.6, ease: 'expo.out' });
    cur = i;
    prog.style.setProperty('--p', i / 3);
    back.disabled = i === 0;
    lvl.textContent = i < 3 ? `nível ${i + 1} de 3` : 'acesso liberado';
    deeper(i);
    if (i === 0) light(0.08, data.nome || 'CODEM');
    if (i === 1) light(0.3, data.nome.toUpperCase());
    if (i === 2) light(0.6, data.tipo ? data.tipo.toUpperCase() : data.nome.toUpperCase());
    if (i === 3) { light(1, data.nome.toUpperCase() + ' · NO AR EM 24H'); bubble.textContent = msg(); send.href = 'https://wa.me/' + PHONE + '?text=' + encodeURIComponent(msg()); }
    setTimeout(() => { const el = $('input', b) || $('button, a', b); el && el.focus({ preventScroll: true }); }, isReduce() ? 0 : 350);
  }
  function open(e) {
    onOpen && onOpen();
    last = D.activeElement;
    const r = e && e.currentTarget && e.currentTarget.getBoundingClientRect ? e.currentTarget.getBoundingClientRect() : null;
    const x = r ? r.left + r.width / 2 : innerWidth / 2, y = r ? r.top + r.height / 2 : innerHeight / 2;
    build();
    qf.hidden = false;
    D.documentElement.classList.add('locked');
    lenis && lenis.stop();
    go(0);
    if (!isReduce()) {
      gsap.fromTo(walls, { z: -900, opacity: 0 }, { z: 0, opacity: 1, duration: 1.4, ease: 'expo.out' });
      drift = gsap.to(room, { '--t': 1, duration: 8, repeat: -1, yoyo: true });
      const R = Math.ceil(Math.hypot(Math.max(x, innerWidth - x), Math.max(y, innerHeight - y)));
      const flood = D.createElement('div');
      flood.style.cssText = 'position:fixed;inset:0;z-index:95;background:#e3200e;pointer-events:none';
      D.body.appendChild(flood);
      gsap.timeline({ onComplete: () => flood.remove() })
        .fromTo(flood, { clipPath: `circle(0px at ${x}px ${y}px)` }, { clipPath: `circle(${R}px at ${x}px ${y}px)`, duration: 0.55, ease: 'expo.in' })
        .to(flood, { opacity: 0, duration: 0.5, ease: 'power2.out' });
    }
  }
  function close() {
    qf.hidden = true;
    drift && drift.kill();
    D.documentElement.classList.remove('locked');
    lenis && lenis.start();
    last && last.focus && last.focus({ preventScroll: true });
  }

  $$('[data-form]').forEach((a) => a.addEventListener('click', (e) => { e.preventDefault(); open(e); }));
  $$('[data-qf-close]').forEach((b) => b.addEventListener('click', close));
  qf.addEventListener('keydown', (e) => { if (e.key === 'Escape') close(); });
  back.addEventListener('click', () => cur > 0 && go(cur - 1, -1));
  // as telas repetem o que a pessoa digita
  nome.addEventListener('input', () => { const v = nome.value.trim(); if (v) mons.slice(0, Math.round(mons.length * 0.08)).forEach((m) => { m.textContent = v.toUpperCase(); m.classList.add('is-lit'); }); });

  f.addEventListener('submit', (e) => {
    e.preventDefault();
    if (cur === 0) {
      const v = nome.value.trim();
      if (v.length < 2) { $('#qf-err0').textContent = 'Escreve o nome do seu negócio pra eu montar a prévia.'; nome.focus(); return; }
      $('#qf-err0').textContent = ''; data.nome = v; go(1);
    } else if (cur === 2) {
      let v = insta.value.trim().replace(/\s+/g, '');
      if (v && !v.startsWith('@')) v = '@' + v;
      if (v && !/^@[\w.]{2,30}$/.test(v)) { $('#qf-err2').textContent = 'Esse @ parece incompleto. Confere pra mim?'; insta.focus(); return; }
      $('#qf-err2').textContent = ''; data.insta = v; go(3);
    }
  });
  $$('[data-tipo]').forEach((b) => b.addEventListener('click', () => {
    $$('[data-tipo]').forEach((x) => x.classList.toggle('is-on', x === b));
    data.tipo = b.textContent; setTimeout(() => go(2), 220);
  }));
  $('#qf-skip').addEventListener('click', () => { data.insta = ''; insta.value = ''; go(3); });
  send.addEventListener('click', () => setTimeout(close, 400));
  return { open, close };
}
