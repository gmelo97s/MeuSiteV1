// Entrada: o terminal acorda o dono do negócio, a chuva de código toma a tela
// e tudo vira branco: o construto. O logo se desenha e sobe para o topo.
import { $, $$, D, GL, mqMobile } from './util.js';
import { makeRain } from './rain.js';

const LINES = ['Acorda.', 'Tem gente procurando o que você vende. Agora.', 'E não está te achando.'];

export function boot(gsap, { done }) {
  const el = $('#boot');
  const html = D.documentElement;
  if (!el || html.classList.contains('reduce')) { el && el.remove(); done(true); return; }
  el.style.animation = 'none'; // o script carregou: a abertura não precisa do plano B

  let seen = false;
  try { seen = !!sessionStorage.getItem('codem-boot'); sessionStorage.setItem('codem-boot', '1'); } catch (e) {}

  const term = $('#boot-term');
  const spans = $$('.boot__ln span', term);
  const cur = $('.cur', term);
  const white = $('#boot-white');
  const logo = $('#boot-logo');
  const skip = $('#boot-skip');
  const rain = makeRain($('#boot-rain'), { size: mqMobile.matches ? 15 : 19, speed: 0.9 });
  const strokes = $$('.s', logo);
  const fills = $$('.f', logo);

  strokes.forEach((p) => {
    const L = Math.ceil(p.getTotalLength ? p.getTotalLength() : 600) + 2;
    p.style.strokeDasharray = L;
    p.style.strokeDashoffset = L;
  });
  gsap.set(fills, { opacity: 0, scaleY: 0.2, transformOrigin: '50% 50%' });

  const type = (span, txt, per) => {
    const o = { n: 0 };
    return gsap.to(o, {
      n: txt.length, duration: txt.length * per, ease: 'none',
      onStart() { span.parentNode.appendChild(cur); },
      onUpdate() { span.textContent = txt.slice(0, Math.round(o.n)); }
    });
  };
  const melt = () => {
    // as frases viram letras soltas antes de sumir na chuva
    const o = { t: 0 };
    const src = spans.map((s) => s.textContent);
    return gsap.to(o, {
      t: 1, duration: 0.55, ease: 'none',
      onUpdate() {
        spans.forEach((s, j) => {
          s.textContent = src[j].split('').map((c) => (c !== ' ' && Math.random() < o.t ? GL[(Math.random() * GL.length) | 0] : c)).join('');
        });
      }
    });
  };

  const tl = gsap.timeline({ onComplete: finish });
  if (!seen) {
    tl.add(type(spans[0], LINES[0], 0.055), 0.35)
      .add(type(spans[1], LINES[1], 0.026), 1.05)
      .add(type(spans[2], LINES[2], 0.034), 2.45)
      .addLabel('rain', 3.45);
  } else {
    gsap.set(term, { display: 'none' });
    tl.addLabel('rain', 0.05);
  }
  tl.call(() => { rain.start(); cur.remove(); }, null, 'rain')
    .to(skip, { opacity: 0, duration: 0.3 }, 'rain+=0.5')
    .add(melt(), 'rain')
    .to(term, { opacity: 0, filter: 'blur(8px)', scale: 1.04, duration: 0.5, ease: 'power2.in' }, 'rain+=0.2')
    .to(rain.o, { speed: 2.6, duration: 0.6, ease: 'power2.in' }, 'rain+=0.35')
    .fromTo(white, { opacity: 0, clipPath: 'circle(0% at 50% 50%)' }, { opacity: 1, clipPath: 'circle(75% at 50% 50%)', duration: 0.85, ease: 'expo.in' }, 'rain+=0.45')
    .set(white, { clipPath: 'none' })
    .call(() => { rain.stop(); el.style.background = '#fff'; }, null, '>')
    .set(logo, { opacity: 1 }, '<')
    .to(strokes, { strokeDashoffset: 0, duration: 0.75, ease: 'power3.inOut', stagger: 0.09 }, '<')
    .to(fills, { opacity: 1, scaleY: 1, duration: 0.45, ease: 'back.out(2)', stagger: 0.08 }, '<0.3')
    .add(fly(), '>0.15');

  function fly() {
    // o logo sai do centro e encaixa no lugar dele no topo
    return gsap.timeline()
      .call(() => D.getElementById('hd').classList.add('is-on'))
      .to(logo, {
        duration: 0.85, ease: 'expo.inOut',
        x: () => target().x, y: () => target().y, scale: () => target().s
      })
      .to(el, { backgroundColor: 'rgba(255,255,255,0)', duration: 0.5, ease: 'none' }, 0.25)
      .to(white, { opacity: 0, duration: 0.5, ease: 'none' }, 0.25)
      .call(() => done(false), null, 0.3);
  }
  function target() {
    const hl = $('.hd__logo svg').getBoundingClientRect();
    const r = logo.getBoundingClientRect();
    const cur = gsap.getProperty(logo, 'scale') || 1;
    const w0 = r.width / cur;
    // o logo da entrada tem 8 unidades de folga em volta (viewBox -8 -8 998 116)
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
  gsap.set($('.hd__logo'), { opacity: 0 });
  tl.eventCallback('onComplete', () => { gsap.set($('.hd__logo'), { opacity: 1 }); finish(); });

  const hurry = () => { if (tl.progress() < 1) tl.timeScale(5); skip.style.opacity = 0; };
  skip.addEventListener('click', hurry);
  el.addEventListener('pointerdown', (e) => { if (e.target !== skip) hurry(); });
  window.addEventListener('keydown', function k(e) { if (gone) return removeEventListener('keydown', k); if (['Escape', 'Enter', ' '].includes(e.key)) hurry(); });
  window.addEventListener('wheel', function w() { if (gone) return removeEventListener('wheel', w); if (tl.time() > 1.2) hurry(); }, { passive: true });
  addEventListener('resize', () => rain.running && rain.resize());
}
