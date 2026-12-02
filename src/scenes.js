import { $, $$, D, GL, clamp, words, scramble, whileSeen, onceSeen, mqMobile } from './util.js';
import { makeRain } from './rain.js';

const isReduce = () => D.documentElement.classList.contains('reduce');

/* ---------- topo: borda ao rolar e tema escuro sobre o rodapé ---------- */
export function header(ScrollTrigger) {
  const hd = $('#hd');
  const set = () => hd.classList.toggle('is-scrolled', scrollY > 8);
  addEventListener('scroll', set, { passive: true }); set();
  ScrollTrigger.create({ trigger: '#fim', start: 'top 40px', end: 'bottom top', toggleClass: { targets: hd, className: 'is-dark' } });
}

/* ---------- 3: palavras que acendem do cinza ao preto ---------- */
export function say(gsap, ScrollTrigger) {
  const t = $('#say-t');
  const ws = words(t);
  const m = $('#say-m');
  if (isReduce()) return;
  ScrollTrigger.create({
    trigger: t, start: 'top 82%', end: 'bottom 45%', scrub: true,
    onUpdate(self) {
      const k = self.progress * (ws.length + 2);
      ws.forEach((w, i) => { w.style.color = i < k ? 'var(--ink)' : ''; });
    }
  });
  const final = m.textContent;
  m.textContent = '';
  ScrollTrigger.create({
    trigger: m, start: 'top 85%', once: true,
    onEnter() {
      m.textContent = final.replace(/[^ ]/g, () => GL[(Math.random() * GL.length) | 0]);
      scramble(gsap, m, final, { duration: 1.1, onDone: () => m.classList.add('is-glitch') });
    }
  });
}

/* ---------- 4: números que se dividem como células ---------- */
export function nums(gsap, ScrollTrigger) {
  const grid = $('#nums-grid');
  const cells = $$('.cell', grid);
  const fmt = (el, v) => {
    const pre = el.dataset.pre || '', suf = el.dataset.suf || '';
    el.textContent = pre + Math.round(v) + suf;
  };
  const count = () => cells.forEach((c, i) => {
    const n = $('.cell__n', c), to = +n.dataset.to, o = { v: 0 };
    gsap.to(o, { v: to, duration: 1.6, delay: 0.15 * i, ease: 'power3.out', onUpdate: () => fmt(n, o.v) });
  });
  if (isReduce()) return;
  cells.forEach((c) => fmt($('.cell__n', c), 0));
  gsap.from('.nums__t', { opacity: 0, y: 60, duration: 1.1, ease: 'expo.out', scrollTrigger: { trigger: '.nums__t', start: 'top 85%', once: true } });

  if (mqMobile.matches) {
    cells.forEach((c) => gsap.from(c, { opacity: 0, y: 80, scale: 0.94, duration: 1, ease: 'expo.out', scrollTrigger: { trigger: c, start: 'top 88%', once: true } }));
    onceSeen(grid, count, { threshold: 0.15 });
    return;
  }
  // as quatro começam juntas no centro e se dividem: primeiro em duas, depois em quatro
  const g = grid.getBoundingClientRect();
  const d = cells.map((c) => {
    const r = c.getBoundingClientRect();
    return { x: g.left + g.width / 2 - (r.left + r.width / 2), y: g.top + g.height / 2 - (r.top + r.height / 2) };
  });
  gsap.set(cells, { x: (i) => d[i].x, y: (i) => d[i].y, scale: 0.42, borderRadius: 400, opacity: 0, zIndex: (i) => 4 - i });
  gsap.set(cells.slice(1), { opacity: 0 });
  gsap.set($$('.cell > *', grid), { opacity: 0 });
  const tl = gsap.timeline({ paused: true });
  tl.to(cells, { opacity: 1, duration: 0.3 }, 0)
    .to(cells, { x: 0, scale: 0.7, duration: 0.8, ease: 'back.out(1.5)' }, 0.25)
    .to(cells, { y: 0, scale: 1, borderRadius: (i) => (i ? 44 : 44), duration: 0.95, ease: 'back.out(1.3)' }, 0.85)
    .to($$('.cell > *', grid), { opacity: 1, duration: 0.6, stagger: 0.03 }, 1.35)
    .call(count, null, 1.3);
  ScrollTrigger.create({ trigger: grid, start: 'top 72%', once: true, onEnter: () => tl.play() });
}

/* ---------- 5: objeções que viram respostas ---------- */
export function obj(gsap, ScrollTrigger) {
  const list = $$('#obj-list li').map((li) => ['“' + $('q', li).textContent + '”', $('span', li).textContent]);
  const line = $('#obj-line');
  const dots = $$('#obj-dots i');
  if (isReduce()) return;
  const N = list.length;
  const jitter = list.map(([q, a]) => Array.from({ length: Math.max(q.length, a.length) }, () => Math.random()));
  let key = '';
  const esc = (c) => (c === '<' ? '&lt;' : c === '>' ? '&gt;' : c === '&' ? '&amp;' : c);
  function render(p) {
    const seg = clamp(p, 0, 0.9999) * N;
    const i = Math.floor(seg), t = seg - i;
    dots.forEach((d, j) => d.style.setProperty('--p', j < i ? 1 : j === i ? clamp(t / 0.85) : 0));
    const [q, a] = list[i];
    const k = i + ':' + Math.round(t * 400);
    if (k === key) return; key = k;
    let h = '';
    if (t < 0.3) {
      // digitando a objeção
      const n = Math.round((t / 0.3) * q.length);
      h = '<span class="o">' + q.slice(0, n).split('').map(esc).join('') + '</span><i class="cur"></i>';
    } else if (t < 0.42) {
      // risca da esquerda para a direita
      const f = (t - 0.3) / 0.12, n = Math.round(f * q.length);
      h = '<span class="x">' + q.slice(0, n).split('').map(esc).join('') + '</span><span class="o">' + q.slice(n).split('').map(esc).join('') + '</span>';
    } else if (t < 0.8) {
      // decodifica: letra por letra, passando por caracteres aleatórios
      const f = (t - 0.42) / 0.38, L = Math.max(q.length, a.length), jj = jitter[i];
      for (let j = 0; j < L; j++) {
        const r = 0.08 + (j / L) * 0.6 + jj[j] * 0.25;
        if (f >= r) h += '<span class="n">' + esc(a[j] || '') + '</span>';
        else if (f >= r - 0.2) h += a[j] === ' ' || q[j] === ' ' ? ' ' : '<span class="gl">' + esc(GL[(Math.random() * GL.length) | 0]) + '</span>';
        else h += q[j] ? '<span class="x">' + esc(q[j]) + '</span>' : '';
      }
    } else {
      h = '<span class="n">' + a.split('').map(esc).join('') + '</span>';
    }
    line.innerHTML = h;
  }
  render(0);
  ScrollTrigger.create({
    trigger: '#obj', start: 'top top', end: () => '+=' + Math.round(innerHeight * N * 0.8), pin: '.obj__pin', scrub: 0.4,
    onUpdate: (self) => render(self.progress)
  });
  gsap.from('.obj__k', { opacity: 0, y: 30, duration: 0.9, ease: 'expo.out', scrollTrigger: { trigger: '#obj', start: 'top 70%', once: true } });
}

/* ---------- 6: portfólio, um site por vez, com o celular girando ---------- */
const WORK = [
  { w: 'MERGULHO', n: 'Acqua Fisio Fortunata', l: 'A piscina aquecida agora aparece pra quem procura aula de natação no bairro.', c: ['Aula experimental em 1 toque', 'Uma turma pra cada idade', 'Tour pela estrutura'], m: 'acqua-m', d: 'acqua-d' },
  { w: 'PET', n: 'Zoobotica Pet Shop', l: 'Day care, hotel e banho com preço à mostra. O tutor escolhe e pede no WhatsApp.', c: ['Preço à mostra', 'Extras com 1 toque', 'Pedido no WhatsApp'], m: 'pet-m', d: 'pet-d' },
  { w: 'CARDÁPIO', n: 'Mitte · cardápio do bar', l: 'O drink sugere a porção. A porção sugere o drink. E a conta da mesa sobe.', c: ['Abre pelo QR Code', 'Sem PDF e sem zoom', 'Sugestão que vende'], m: 'cardapio-m', d: 'cardapio-d' },
  { w: 'RESERVA', n: 'Mitte · reservas de aniversário', l: 'Reserva em seis passos, a qualquer hora. Mais de 500 pedidos organizados desde abril.', c: ['Uma pergunta por tela', 'Resumo antes de enviar', 'Painel no lugar da planilha'], m: 'aniv-m2', d: 'mitte-d', p: 'aniv-m-r' },
  { w: 'VITRINE', n: 'Bolsa & Verso', l: 'Vitrine com cara de grife e pedido direto no WhatsApp, sem taxa de plataforma.', c: ['57 produtos com busca', 'Sacola que monta o pedido', '0% de taxa'], m: 'bolsa-m', d: 'bolsa-d' }
];

export function work(gsap, ScrollTrigger) {
  const sec = $('#work');
  const word = $('#work-word');
  const spin = $('#phone-w');
  const scr = $('#w-scr');
  const mscr = $('#mac-scr');
  const nameEl = $('#work-name'), lineEl = $('#work-line'), iEl = $('#work-i');
  const nav = $('#work-nav');
  const orbit = $$('#orbit span');
  const mob = mqMobile.matches;
  const lite = !!(navigator.connection && (navigator.connection.saveData || /2g/.test(navigator.connection.effectiveType || '')));
  const N = WORK.length;

  const mk = (src, poster) => {
    const v = D.createElement('video');
    v.muted = true; v.defaultMuted = true; v.loop = true; v.playsInline = true;
    v.setAttribute('muted', ''); v.setAttribute('playsinline', ''); v.preload = 'none';
    v.poster = '/media/' + poster + '.jpg';
    v.dataset.src = '/media/' + src + (lite ? '-s' : '') + '.mp4';
    v.style.opacity = 0;
    return v;
  };
  const pv = WORK.map((w) => scr.appendChild(mk(w.m, w.p || w.m)));
  const dv = mob ? [] : WORK.map((w) => mscr.appendChild(mk(w.d, w.d)));
  const load = (v) => { if (v && !v.src) { v.src = v.dataset.src; v.preload = 'auto'; } };
  const play = (v) => { if (!v) return; load(v); const p = v.play(); p && p.catch(() => {}); };

  WORK.forEach((w, i) => {
    const li = D.createElement('li');
    li.innerHTML = '<button type="button" aria-label="' + w.n + '"><i></i></button>';
    nav.appendChild(li);
  });
  const bars = $$('button', nav);

  const fit = (txt) => {
    // a palavra de fundo ocupa a largura toda, seja curta ou longa
    const per = mob ? 0.66 : 0.64;
    const vw = Math.min(innerWidth * 0.94 / (txt.length * per), innerWidth * (mob ? 0.34 : 0.24), innerHeight * 0.42);
    word.style.setProperty('--fs', Math.round(vw) + 'px');
  };

  let cur = -1, seen = false, spinTl = null;
  function show(i, dir = 1, instant = false) {
    if (i === cur) return;
    const prev = cur; cur = i;
    const w = WORK[i];
    iEl.textContent = String(i + 1).padStart(2, '0');
    load(pv[i]); load(dv[i]); load(pv[i + 1]); load(dv[i + 1]);
    const swapPhone = () => { pv.forEach((v, j) => { v.style.opacity = j === i ? 1 : 0; if (j !== i) v.pause(); }); if (seen) play(pv[i]); };
    const swapMac = () => dv.forEach((v, j) => { v.style.opacity = j === i ? 1 : 0; if (j === i) { seen && play(v); } else v.pause(); });
    orbit.forEach((o, k) => (o.textContent = w.c[k]));
    if (instant || prev < 0 || isReduce()) {
      swapPhone(); swapMac(); word.textContent = w.w; fit(w.w);
      nameEl.textContent = w.n; lineEl.textContent = w.l;
      return;
    }
    spinTl && spinTl.kill();
    const rot = gsap.getProperty(spin, 'rotationY');
    let swapped = false;
    spinTl = gsap.timeline();
    spinTl.to(spin, {
      rotationY: Math.round(rot / 360) * 360 + 360 * dir, duration: 1.15, ease: 'power3.inOut',
      onUpdate() {
        const a = Math.abs((gsap.getProperty(spin, 'rotationY') - rot) % 360);
        if (!swapped && a > 120) { swapped = true; swapPhone(); }
      },
      onComplete() { if (!swapped) swapPhone(); }
    }, 0)
      .fromTo(spin.parentNode, { y: 0 }, { y: -24, duration: 0.55, ease: 'power2.out', yoyo: true, repeat: 1 }, 0)
      .call(swapMac, null, 0.35)
      .fromTo(mscr, { filter: 'brightness(1)' }, { filter: 'brightness(2.2) saturate(0)', duration: 0.18, yoyo: true, repeat: 1, ease: 'power1.inOut' }, 0.2)
      .add(scramble(gsap, word, w.w, { duration: 0.9, chars: 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789#%&' }), 0)
      .call(() => fit(w.w), null, 0.02)
      .to([nameEl, lineEl], { opacity: 0, y: -16 * dir, duration: 0.25, ease: 'power2.in' }, 0)
      .call(() => { nameEl.textContent = w.n; lineEl.textContent = w.l; }, null, 0.26)
      .fromTo([nameEl, lineEl], { opacity: 0, y: 22 * dir }, { opacity: 1, y: 0, duration: 0.6, ease: 'expo.out', stagger: 0.06 }, 0.3);
  }
  show(0, 1, true);

  whileSeen(sec, () => { seen = true; play(pv[cur]); play(dv[cur]); startOrbit(); }, () => { seen = false; pv.forEach((v) => v.pause()); dv.forEach((v) => v.pause()); stopOrbit(); }, { rootMargin: '0px 0px -10% 0px' });
  // começa a baixar o primeiro site antes de chegar nele
  onceSeen(sec, () => { load(pv[0]); load(dv[0]); }, { rootMargin: '120% 0px' });

  const stt = ScrollTrigger.create({
    trigger: sec, start: 'top top', end: () => '+=' + Math.round(innerHeight * N * 0.95), pin: '.work__pin', scrub: true,
    onUpdate(self) {
      const s = clamp(self.progress, 0, 0.9999) * N;
      const i = Math.floor(s);
      bars.forEach((b, j) => b.firstChild.style.setProperty('--p', j < i ? 1 : j === i ? s - i : 0));
      if (i !== cur) show(i, i > cur ? 1 : -1);
      // o reflexo da palavra cromada corre com a rolagem
      word.style.setProperty('--sh', (20 + (s % 1) * 60).toFixed(1) + '%');
    }
  });
  bars.forEach((b, j) => b.addEventListener('click', () => {
    const y = stt.start + (stt.end - stt.start) * ((j + 0.15) / N);
    window.__lenis ? window.__lenis.scrollTo(y, { duration: 1.2 }) : scrollTo({ top: y, behavior: 'smooth' });
  }));

  // M5: três cartões orbitando o celular, no sentido horário
  let raf = 0, ang = 0, last = 0;
  const dev = $('.work__dev');
  function orbitFrame(t) {
    raf = requestAnimationFrame(orbitFrame);
    const dt = Math.min(48, t - (last || t)); last = t;
    ang += dt * 0.00032;
    const sp = $('#spin');
    const cx = sp.offsetLeft + sp.offsetWidth / 2, cy = sp.offsetTop + sp.offsetWidth * 1.045;
    const rx = sp.offsetWidth * 1.05, ry = sp.offsetWidth * 0.32;
    orbit.forEach((o, k) => {
      const a = ang + (k * Math.PI * 2) / 3;
      const z = Math.sin(a);
      const x = cx + Math.cos(a) * rx - o.offsetWidth / 2;
      const y = cy + z * ry - o.offsetHeight / 2;
      const s = 0.82 + 0.18 * (z + 1) / 2;
      o.style.transform = `translate3d(${x.toFixed(1)}px, ${y.toFixed(1)}px, 0) scale(${s.toFixed(3)})`;
      o.style.opacity = (0.35 + 0.65 * (z + 1) / 2).toFixed(3);
      o.style.zIndex = z > 0 ? 5 : 1;
    });
  }
  function startOrbit() { if (mob || isReduce() || raf) return; last = 0; raf = requestAnimationFrame(orbitFrame); }
  function stopOrbit() { cancelAnimationFrame(raf); raf = 0; }

  gsap.from('.real__t, .real__lead', { opacity: 0, y: 60, duration: 1.1, stagger: 0.12, ease: 'expo.out', scrollTrigger: { trigger: '.real__intro', start: 'top 70%', once: true } });
  // o notebook e o celular sobem juntos quando a cena chega
  gsap.from('.work__devin', { yPercent: 18, scale: 0.9, opacity: 0, ease: 'power2.out', scrollTrigger: { trigger: sec, start: 'top 95%', end: 'top 20%', scrub: true } });
  addEventListener('resize', () => fit(WORK[cur].w));
}

/* ---------- 7: a conversa no WhatsApp ---------- */
export function how(gsap, ScrollTrigger) {
  const list = $('#chat-list');
  const stEl = $('#chat-st');
  const MSG = [
    { out: 1, h: 'Oi! Vi o site de vocês. Tenho uma confeitaria, dá pra ver como ficaria o meu?', t: '10:02' },
    { typing: 1100, h: 'Oi! Dá sim. Me passa o nome e o @ do Instagram que eu monto a prévia.', t: '10:03' },
    { out: 1, h: 'É a Doce Ponto. O Insta tem o mesmo nome.', t: '10:04' },
    { typing: 900, h: 'Perfeito. Em até 24 horas a prévia chega aqui.', t: '10:05' },
    { sep: 'Dia seguinte' },
    { typing: 1000, card: 1, h: 'Sua prévia ficou pronta. Dá uma olhada e me diz o que achou.', t: '09:40' },
    { out: 1, h: 'Ficou lindo!! Dá pra colocar a foto do bolo de morango no topo?', t: '09:52' },
    { typing: 900, h: 'Claro. Pronto, já troquei.', t: '09:55' },
    { out: 1, h: 'Perfeito. Pode colocar no ar!', t: '09:57' },
    { typing: 900, h: 'No ar. Agora sim a gente acerta o pagamento.', t: '10:01' }
  ];
  let run = 0, timer = 0, on = false;
  const wait = (ms) => new Promise((r) => { timer = setTimeout(r, ms); });
  const add = (m) => {
    const d = D.createElement('div');
    if (m.sep) { d.className = 'msg msg--sep'; d.textContent = m.sep; }
    else {
      d.className = 'msg' + (m.out ? ' msg--out' : '');
      d.innerHTML = (m.card ? '<span class="msg__card"><i></i><b>Prévia do site</b><span>Doce Ponto Confeitaria</span></span>' : '') + m.h + '<small>' + m.t + '</small>';
    }
    list.appendChild(d);
    while (list.children.length > 7) list.firstChild.remove();
    if (!isReduce()) gsap.from(d, { opacity: 0, y: 18, scale: 0.96, transformOrigin: m.out ? '100% 100%' : '0% 100%', duration: 0.45, ease: 'back.out(1.6)' });
    return d;
  };
  async function play(id) {
    list.innerHTML = '';
    for (const m of MSG) {
      if (id !== run) return;
      if (m.typing) {
        stEl.textContent = 'digitando…';
        const ty = add({ h: '' }); ty.className = 'msg msg--typing'; ty.innerHTML = '<i></i><i></i><i></i>';
        await wait(m.typing);
        if (id !== run) return;
        ty.remove(); stEl.textContent = 'online';
      } else await wait(m.sep ? 500 : 900);
      if (id !== run) return;
      add(m);
      await wait(m.out ? 700 : 1300);
    }
    await wait(4000);
    if (id === run && on) play(++run);
  }
  if (isReduce()) { MSG.slice(-7).forEach(add); return; }
  whileSeen($('#phone-c'), () => { if (on) return; on = true; play(++run); }, () => { on = false; run++; clearTimeout(timer); }, { threshold: 0.35 });

  gsap.from('#how-t', { opacity: 0, y: 60, duration: 1.1, ease: 'expo.out', scrollTrigger: { trigger: '#como-funciona', start: 'top 70%', once: true } });
  $$('.how__steps li').forEach((li) => gsap.from(li, { opacity: 0, x: -40, duration: 1, ease: 'expo.out', scrollTrigger: { trigger: li, start: 'top 85%', once: true } }));
  gsap.fromTo('.how__phone', { yPercent: 12, rotate: 3 }, { yPercent: -6, rotate: -2, ease: 'none', scrollTrigger: { trigger: '#como-funciona', start: 'top bottom', end: 'bottom top', scrub: true } });
}

/* ---------- 8: pílula azul ou vermelha ---------- */
export function pick(gsap, ScrollTrigger) {
  const sec = $('#escolha');
  const msg = $('#pick-blue');
  const blue = $('#pill-blue');
  const LINES = [
    'Tem certeza? Amanhã ele procura de novo. E acha o seu concorrente.',
    'A pílula azul não funciona aqui. Você já viu demais.',
    'Tá bom. A vermelha continua ali do lado. Sem pressa.'
  ];
  let k = 0;
  blue.addEventListener('click', () => {
    sec.classList.remove('is-blue', 'is-glitch'); void sec.offsetWidth;
    sec.classList.add('is-blue', 'is-glitch');
    const to = LINES[Math.min(k++, LINES.length - 1)];
    if (isReduce()) { msg.textContent = to; return; }
    msg.textContent = to.replace(/[^ ]/g, () => GL[(Math.random() * GL.length) | 0]);
    scramble(gsap, msg, to, { duration: 0.8 });
    gsap.fromTo('#pill-red', { scale: 1 }, { scale: 1.05, duration: 0.25, yoyo: true, repeat: 3, ease: 'power1.inOut' });
  });
  if (isReduce()) return;
  gsap.from('.pick__t', { opacity: 0, y: 70, duration: 1.2, ease: 'expo.out', scrollTrigger: { trigger: sec, start: 'top 70%', once: true } });
  gsap.from('.pick__deal > div', { opacity: 0, y: 50, duration: 1, stagger: 0.1, ease: 'expo.out', scrollTrigger: { trigger: '.pick__deal', start: 'top 85%', once: true } });
  gsap.from('.pillb', { opacity: 0, y: 80, duration: 1.1, stagger: 0.14, ease: 'expo.out', scrollTrigger: { trigger: '.pills', start: 'top 85%', once: true } });
}

/* ---------- 9: dúvidas com abertura suave ---------- */
export function faq(gsap) {
  $$('.qa').forEach((d) => {
    const s = $('summary', d), a = $('.qa__a', d);
    s.addEventListener('click', (e) => {
      if (isReduce()) return;
      e.preventDefault();
      if (d.open) gsap.fromTo(a, { height: a.offsetHeight, opacity: 1 }, { height: 0, opacity: 0, duration: 0.35, ease: 'power2.inOut', onComplete() { d.open = false; a.style.height = ''; a.style.opacity = ''; } });
      else { d.open = true; const h = a.scrollHeight; gsap.fromTo(a, { height: 0, opacity: 0 }, { height: h, opacity: 1, duration: 0.5, ease: 'expo.out', onComplete() { a.style.height = ''; } }); }
    });
  });
  if (isReduce()) return;
  gsap.from('#faq-t', { opacity: 0, y: 50, duration: 1, ease: 'expo.out', scrollTrigger: { trigger: '#duvidas', start: 'top 75%', once: true } });
}

/* ---------- rodapé: a chuva volta, fim da simulação ---------- */
export function end(gsap) {
  const cv = $('#end-rain');
  if (isReduce()) return;
  const rain = makeRain(cv, { size: mqMobile.matches ? 14 : 18, speed: 0.6, fade: 0.07 });
  whileSeen($('#fim'), () => rain.start(), () => rain.stop());
  addEventListener('resize', () => rain.resize());
  gsap.from('.end__t', { opacity: 0, y: 60, duration: 1.2, ease: 'expo.out', scrollTrigger: { trigger: '#fim', start: 'top 70%', once: true } });
}
