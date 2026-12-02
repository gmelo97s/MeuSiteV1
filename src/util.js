export const D = document;
export const $ = (s, r = D) => r.querySelector(s);
export const $$ = (s, r = D) => Array.from(r.querySelectorAll(s));
export const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v));

export const PHONE = '5511937654207';
export const mqMobile = matchMedia('(max-width: 760px)');
export const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
export const coarse = matchMedia('(pointer: coarse)').matches;
export const isReduce = () => D.documentElement.classList.contains('reduce');

// letras que aparecem enquanto um texto "decodifica" (todas existem na Geist Mono)
export const GL = '0123456789ABCDEFGHJKLMNPQRSTUVWXYZ#$%&*+=<>?/\\|';

export const brl = (v) => 'R$ ' + Math.round(v).toLocaleString('pt-BR');

// quebra um texto em palavras (span.w), preservando os espaços
export function words(el) {
  const txt = el.textContent.trim().replace(/\s+/g, ' ');
  el.textContent = '';
  const out = [];
  txt.split(' ').forEach((w, i, a) => {
    const s = D.createElement('span');
    s.className = 'w';
    s.textContent = w;
    el.appendChild(s);
    out.push(s);
    if (i < a.length - 1) el.appendChild(D.createTextNode(' '));
  });
  return out;
}

// troca o texto de um elemento passando por letras aleatórias
export function scramble(gsap, el, to, { duration = 0.9, chars = GL, onDone } = {}) {
  const from = el.textContent;
  const len = Math.max(from.length, to.length);
  const at = Array.from({ length: len }, (_, i) => 0.15 + (i / len) * 0.55 + Math.random() * 0.25);
  const o = { t: 0 };
  return gsap.to(o, {
    t: 1, duration, ease: 'none',
    onUpdate() {
      let s = '';
      for (let i = 0; i < len; i++) {
        const r = at[i];
        if (o.t >= r) s += to[i] || '';
        else if (o.t >= r - 0.22) s += to[i] === ' ' ? ' ' : chars[(Math.random() * chars.length) | 0];
        else s += from[i] || '';
      }
      el.textContent = s;
    },
    onComplete() { el.textContent = to; onDone && onDone(); }
  });
}

// roda uma função enquanto o elemento está na tela
export function whileSeen(el, on, off, opts = {}) {
  const io = new IntersectionObserver((es) => es.forEach((e) => (e.isIntersecting ? on() : off && off())), opts);
  io.observe(el);
  return io;
}

export function onceSeen(el, fn, opts = {}) {
  const io = new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting) { io.disconnect(); fn(); } }), opts);
  io.observe(el);
}

export function playSafe(v) { if (!v) return; const p = v.play(); p && p.catch(() => {}); }
