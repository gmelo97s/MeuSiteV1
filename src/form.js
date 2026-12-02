// Três perguntas, uma por tela, que montam a mensagem e abrem o WhatsApp.
import { $, $$, D, PHONE } from './util.js';

export function form(gsap, lenis) {
  const qf = $('#qf'), f = $('#qf-form'), steps = $$('.qf__step', qf), prog = $('#qf-prog'), back = $('#qf-back');
  const nome = $('#qf-nome'), insta = $('#qf-insta'), bubble = $('#qf-bubble'), send = $('#qf-send');
  const data = { nome: '', tipo: '', insta: '' };
  const reduce = () => D.documentElement.classList.contains('reduce');
  let cur = 0, last = null;
  const msg = () => 'Olá! Quero ver a prévia do meu site.\nNegócio: ' + data.nome + '\nTipo: ' + (data.tipo || 'não informado') + '\nInstagram: ' + (data.insta || 'ainda não tenho');

  function go(i, dir = 1) {
    const a = steps[cur], b = steps[i];
    if (a !== b) a.classList.remove('is-on');
    b.classList.add('is-on');
    steps.forEach((s) => (s.inert = s !== b));
    if (!reduce()) gsap.fromTo(b, { opacity: 0, y: 50 * dir }, { opacity: 1, y: 0, duration: 0.6, ease: 'expo.out' });
    cur = i;
    prog.style.setProperty('--p', i / 3);
    back.disabled = i === 0;
    if (i === 3) { bubble.textContent = msg(); send.href = 'https://wa.me/' + PHONE + '?text=' + encodeURIComponent(msg()); }
    setTimeout(() => { const el = $('input', b) || $('button, a', b); el && el.focus({ preventScroll: true }); }, reduce() ? 0 : 350);
  }
  function open(e) {
    last = D.activeElement;
    const r = e && e.currentTarget && e.currentTarget.getBoundingClientRect ? e.currentTarget.getBoundingClientRect() : null;
    const x = r ? r.left + r.width / 2 : innerWidth / 2, y = r ? r.top + r.height / 2 : innerHeight / 2;
    qf.hidden = false;
    D.documentElement.classList.add('locked');
    lenis && lenis.stop();
    steps.forEach((s) => s.classList.remove('is-on'));
    cur = 0; go(0);
    if (!reduce()) {
      const R = Math.ceil(Math.hypot(Math.max(x, innerWidth - x), Math.max(y, innerHeight - y)));
      // a tela inunda de vermelho a partir do botão e clareia no formulário
      const flood = D.createElement('div');
      flood.style.cssText = 'position:fixed;inset:0;z-index:95;background:#e3200e;pointer-events:none';
      D.body.appendChild(flood);
      gsap.timeline({ onComplete: () => flood.remove() })
        .fromTo(flood, { clipPath: `circle(0px at ${x}px ${y}px)` }, { clipPath: `circle(${R}px at ${x}px ${y}px)`, duration: 0.6, ease: 'expo.in' })
        .to(flood, { opacity: 0, duration: 0.5, ease: 'power2.out' });
    }
  }
  function close() {
    qf.hidden = true;
    D.documentElement.classList.remove('locked');
    lenis && lenis.start();
    last && last.focus && last.focus({ preventScroll: true });
  }

  $$('[data-form]').forEach((a) => a.addEventListener('click', (e) => { e.preventDefault(); open(e); }));
  $$('[data-qf-close]').forEach((b) => b.addEventListener('click', close));
  qf.addEventListener('keydown', (e) => { if (e.key === 'Escape') close(); });
  back.addEventListener('click', () => cur > 0 && go(cur - 1, -1));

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
}
