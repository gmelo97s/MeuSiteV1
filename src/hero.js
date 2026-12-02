// Abertura: a headline, a frase da dor e o celular que vem crescendo até o centro
// pra rodar a VSL. A cena fica presa enquanto a pessoa rola.
import { $, $$, mqMobile, coarse, isReduce, whileSeen, playSafe } from './util.js';

const ICONS = {
  pin: '<svg viewBox="0 0 24 32"><path d="M12 1C5.9 1 1 5.8 1 11.8 1 20 12 31 12 31s11-11 11-19.2C23 5.8 18.1 1 12 1z" fill="#ff3b24"/><circle cx="12" cy="11.5" r="4.4" fill="#fff"/></svg>',
  star: '<svg viewBox="0 0 24 24"><path d="M12 2.5l2.9 6.1 6.6.8-4.9 4.6 1.3 6.6L12 17.3l-5.9 3.3 1.3-6.6-4.9-4.6 6.6-.8z" fill="#ffc531"/></svg>',
  chat: '<svg viewBox="0 0 24 24"><path d="M12 3.2a8.8 8.8 0 0 0-7.6 13.2L3.3 20.7l4.4-1.1A8.8 8.8 0 1 0 12 3.2z" fill="#1fbf4f"/></svg>',
  search: '<svg viewBox="0 0 24 24"><circle cx="10.5" cy="10.5" r="6.5" fill="none" stroke="#2a7bff" stroke-width="3"/><path d="M15.5 15.5L20.5 20.5" stroke="#2a7bff" stroke-width="3.4" stroke-linecap="round"/></svg>',
  bag: '<svg viewBox="0 0 24 24"><path d="M5 8h14l-1 13H6z" fill="#8b5cf6"/><path d="M9 8V6a3 3 0 0 1 6 0v2" fill="none" stroke="#8b5cf6" stroke-width="2.2"/></svg>',
  paw: '<svg viewBox="0 0 24 24"><ellipse cx="12" cy="16" rx="5.5" ry="4.5" fill="#ff8a1f"/><circle cx="6" cy="10" r="2.4" fill="#ff8a1f"/><circle cx="18" cy="10" r="2.4" fill="#ff8a1f"/><circle cx="9.5" cy="6" r="2.4" fill="#ff8a1f"/><circle cx="14.5" cy="6" r="2.4" fill="#ff8a1f"/></svg>',
  drink: '<svg viewBox="0 0 24 24"><path d="M4 4h16l-8 9z" fill="#ff4fa0"/><path d="M12 13v7M8 20h8" stroke="#ff4fa0" stroke-width="2.2" stroke-linecap="round"/></svg>',
  heart: '<svg viewBox="0 0 24 24"><path d="M12 21s-8-5.3-8-11.2A4.6 4.6 0 0 1 12 7a4.6 4.6 0 0 1 8 2.8C20 15.7 12 21 12 21z" fill="#ff3b24"/></svg>'
};

export function hero(gsap, ScrollTrigger) {
  const st = $('#top');
  const heroEl = $('#hero');
  const vsl = $('#vsl');
  const phone = $('#phone-v');
  const video = $('#vsl-video');
  const L = $('#vsl-l'), R = $('#vsl-r');
  const mob = () => mqMobile.matches;
  const reduce = isReduce();

  // qual VSL: a da história (a) ou a dos melhores momentos (b); ?vsl=b troca pra comparar
  const pick = new URLSearchParams(location.search).get('vsl') === 'b' ? 'b' : 'a';
  const lite = !!(navigator.connection && (navigator.connection.saveData || /2g|3g/.test(navigator.connection.effectiveType || '')));
  video.poster = `/media/vsl-${pick}.jpg`;
  const src = `/media/vsl-${pick}${lite || mob() ? '-s' : ''}.mp4`;
  let loaded = false;
  const load = () => { if (loaded) return; loaded = true; video.src = src; video.preload = 'auto'; };
  setTimeout(load, 1200);
  whileSeen(st, () => { load(); playSafe(video); }, () => video.pause(), { threshold: 0.05 });

  // ícones que flutuam em volta do celular, em camadas de profundidade
  const fl = $('#vsl-float');
  const keys = Object.keys(ICONS);
  const floats = keys.concat(keys.slice(0, 4)).map((k, i) => {
    const d = document.createElement('i'); d.className = 'vflo'; d.innerHTML = ICONS[k]; fl.appendChild(d);
    const a = (i / 12) * Math.PI * 2 + 0.3;
    const rx = mob() ? 0.62 : 0.95, ry = 0.42;
    const z = 0.55 + ((i * 37) % 10) / 14;
    return { d, a, rx, ry, z };
  });
  const place = (spread) => {
    const vw = innerWidth, vh = innerHeight;
    floats.forEach(({ d, a, rx, ry, z }) => {
      gsap.set(d, { x: Math.cos(a) * vw * rx * 0.5 * spread, y: Math.sin(a) * vh * ry * spread, scale: z, opacity: spread > 0.05 ? 1 : 0, filter: z < 0.8 ? 'blur(1.5px)' : 'none' });
    });
  };
  place(0);

  if (reduce) { place(1); return { intro() {} }; }

  // pose inicial: pequeno, espiando por baixo do texto
  const peek = () => {
    const ph = vsl.offsetWidth * 2.09;
    return { y: innerHeight * (mob() ? 0.64 : 0.6), scale: mob() ? 0.5 : 0.5 };
  };
  gsap.set(vsl, { y: () => peek().y, scale: () => peek().scale, transformOrigin: '50% 0%' });

  const tl = gsap.timeline({
    defaults: { ease: 'none' },
    scrollTrigger: { trigger: st, start: 'top top', end: () => '+=' + Math.round(innerHeight * (mob() ? 1.5 : 1.8)), pin: true, scrub: 0.6, invalidateOnRefresh: true }
  });
  const spread = { s: 0 };
  tl.to(heroEl, { y: () => -innerHeight * 0.22, opacity: 0, duration: 0.32, ease: 'power1.in' }, 0)
    .fromTo(vsl, { y: () => peek().y, scale: () => peek().scale }, { y: 0, scale: 1, duration: 0.45, ease: 'power2.inOut' }, 0)
    .to(spread, { s: 1, duration: 0.4, ease: 'power2.out', onUpdate: () => place(spread.s) }, 0.12)
    .fromTo([L, R], { opacity: 0, y: 30 }, { opacity: 1, y: 0, duration: 0.12, stagger: 0.06 }, 0.5)
    .to({}, { duration: 0.42 }, 0.58);

  // o celular acompanha o mouse, de leve
  if (!coarse) {
    gsap.set(vsl, { transformPerspective: 1400 });
    const rx = gsap.quickTo(phone, 'rotationX', { duration: 0.9, ease: 'power3.out' });
    const ry = gsap.quickTo(phone, 'rotationY', { duration: 0.9, ease: 'power3.out' });
    const fx = gsap.quickTo(fl, 'x', { duration: 1.2, ease: 'power3.out' });
    const fy = gsap.quickTo(fl, 'y', { duration: 1.2, ease: 'power3.out' });
    addEventListener('pointermove', (e) => {
      const nx = e.clientX / innerWidth - 0.5, ny = e.clientY / innerHeight - 0.5;
      ry(nx * 14); rx(-ny * 9); fx(nx * -40); fy(ny * -30);
    }, { passive: true });
  }
  addEventListener('resize', () => place(spread.s));

  function intro() {
    const t = $('.hero__t');
    t.innerHTML = t.textContent.trim().split(' ').map((w) => '<span class="w" style="display:inline-block">' + w + '</span>').join(' ');
    const itl = gsap.timeline();
    itl.from('.hero__eye', { opacity: 0, y: 20, duration: 0.7, ease: 'expo.out' }, 0)
      .from($$('.w', t), { opacity: 0, y: 60, rotateX: -50, transformOrigin: '50% 100%', duration: 1, stagger: 0.06, ease: 'expo.out' }, 0.08)
      .from('.hero__sub', { opacity: 0, y: 30, scale: 0.96, duration: 0.9, ease: 'expo.out' }, 0.55)
      .from('.hero__hook', { opacity: 0, y: 16, duration: 0.8, ease: 'expo.out' }, 0.8)
      .from(phone, { yPercent: 30, opacity: 0, duration: 1.3, ease: 'expo.out' }, 0.4);
    return itl;
  }
  return { intro };
}
