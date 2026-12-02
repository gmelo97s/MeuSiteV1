// Recursos com demonstração de verdade, numa faixa que anda para o lado enquanto a pessoa rola.
import { $, $$, D, GL, brl, clamp, scramble, whileSeen, onceSeen, mqMobile, coarse, isReduce, playSafe } from './util.js';

export function features(gsap, ScrollTrigger) {
  const sec = $('#recursos');
  const track = $('#feat-track');
  const cards = $$('.fc', track);
  const nav = $('#feat-nav');

  // índice clicável com o nome de cada recurso
  const btns = cards.map((c, i) => {
    const b = D.createElement('button'); b.type = 'button'; b.textContent = $('.fc__t', c).textContent; nav.appendChild(b); return b;
  });

  let st = null, lastK = -1;
  // até a borda direita do último cartão, com a mesma margem do começo
  const dist = () => { const l = cards[cards.length - 1]; return Math.max(0, l.offsetLeft + l.offsetWidth + parseFloat(getComputedStyle(track).paddingLeft) - innerWidth); };
  if (!isReduce()) {
    const tween = gsap.to(track, { x: () => -dist(), ease: 'none' });
    st = ScrollTrigger.create({
      trigger: sec, start: 'top top', end: () => '+=' + Math.round(dist() * (mqMobile.matches ? 1.15 : 1)), pin: '.feat__pin', scrub: 0.6, animation: tween, invalidateOnRefresh: true,
      // no toque, a faixa para com um cartão inteiro no começo da tela
      snap: coarse ? { snapTo: (v) => { const pl = parseFloat(getComputedStyle(track).paddingLeft), d = dist() || 1; return cards.map((c) => clamp((c.offsetLeft - pl) / d)).reduce((a, b) => (Math.abs(b - v) < Math.abs(a - v) ? b : a), 0); }, duration: { min: 0.2, max: 0.6 }, delay: 0.06, ease: 'power2.inOut' } : false,
      onUpdate(self) {
        const x = self.progress * dist() + innerWidth * 0.35;
        let k = 0; cards.forEach((c, i) => { if (c.offsetLeft <= x) k = i; });
        if (k === lastK) return; lastK = k;
        btns.forEach((b, i) => b.classList.toggle('is-on', i === k));
        const on = btns[k]; if (on && nav.scrollWidth > nav.clientWidth) nav.scrollTo({ left: on.offsetLeft - 20, behavior: 'smooth' });
      }
    });
    gsap.from('.feat__hd > *', { opacity: 0, y: 50, duration: 1, stagger: 0.1, ease: 'expo.out', scrollTrigger: { trigger: sec, start: 'top 70%', once: true } });
  } else {
    track.style.overflowX = 'auto';
  }
  btns.forEach((b, i) => b.addEventListener('click', () => {
    if (!st) { cards[i].scrollIntoView({ behavior: 'smooth', inline: 'start', block: 'nearest' }); return; }
    const p = clamp((cards[i].offsetLeft - parseFloat(getComputedStyle(track).paddingLeft)) / dist());
    const y = st.start + (st.end - st.start) * p + 2;
    window.__lenis ? window.__lenis.scrollTo(y, { duration: 1.2 }) : scrollTo({ top: y, behavior: 'smooth' });
  }));

  voice(gsap);
  ar();
  combo(gsap);
  logo3d(gsap);
  fees();
  flix();
  beforeAfter();
  seo(gsap);
  ads(gsap);
  copy(gsap);
}

/* 01: busca por voz de verdade (Web Speech), com plano B digitado */
function voice(gsap) {
  const mic = $('#voz-mic'), q = $('#voz-q'), items = $$('#voz-res li');
  const SR = window.SpeechRecognition || window.webkitSpeechRecognition;
  const norm = (s) => s.toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '');
  function filter(text) {
    const t = norm(text);
    const hits = items.filter((li) => li.dataset.k.split(' ').some((k) => k.length > 2 && t.includes(norm(k))));
    items.forEach((li) => { li.classList.toggle('is-hit', hits.includes(li)); li.classList.toggle('is-off', hits.length > 0 && !hits.includes(li)); });
    return hits.length;
  }
  function fake() {
    const phrase = 'pizza de calabresa'; const o = { n: 0 };
    mic.classList.add('is-on');
    gsap.to(o, { n: phrase.length, duration: 1.4, ease: 'none', onUpdate: () => { const s = phrase.slice(0, Math.round(o.n)); q.innerHTML = 'Você disse: <b>"' + s + '"</b>'; filter(s); }, onComplete: () => mic.classList.remove('is-on') });
  }
  let rec = null, busy = false;
  mic.addEventListener('click', () => {
    if (busy) return;
    if (!SR) { fake(); return; }
    try {
      rec = new SR(); rec.lang = 'pt-BR'; rec.interimResults = true; rec.maxAlternatives = 1;
      busy = true; mic.classList.add('is-on'); q.innerHTML = 'Ouvindo… fale o nome de um prato';
      let got = false;
      rec.onresult = (e) => { const s = Array.from(e.results).map((r) => r[0].transcript).join(' '); got = true; q.innerHTML = 'Você disse: <b>"' + s + '"</b>'; filter(s); };
      // sem permissão, sem microfone ou em silêncio: mostra como funciona com uma frase de exemplo
      let shown = false;
      const fallback = () => { if (got || shown) return; shown = true; q.innerHTML = 'Não deu pra ouvir. Olha como funciona:'; setTimeout(fake, 700); };
      const guard = setTimeout(() => { if (!got) { try { rec.abort(); } catch (e) {} fallback(); } }, 6500);
      rec.onerror = () => { busy = false; mic.classList.remove('is-on'); clearTimeout(guard); fallback(); };
      rec.onend = () => { busy = false; mic.classList.remove('is-on'); clearTimeout(guard); fallback(); };
      rec.start();
    } catch (e) { busy = false; fake(); }
  });
}

/* 02: realidade aumentada com a pizza de 30 cm em tamanho real */
function ar() {
  const box = $('#ar-box'), hint = $('#ar-hint');
  onceSeen(box, async () => {
    try {
      await import('@google/model-viewer');
      const mv = D.createElement('model-viewer');
      mv.setAttribute('src', '/media/pizza.glb');
      mv.setAttribute('alt', 'Pizza de 30 centímetros em 3D');
      ['ar', 'camera-controls', 'auto-rotate'].forEach((a) => mv.setAttribute(a, ''));
      mv.setAttribute('ar-modes', 'webxr scene-viewer quick-look');
      mv.setAttribute('ar-scale', 'fixed');
      mv.setAttribute('ar-placement', 'floor');
      mv.setAttribute('touch-action', 'pan-y');
      mv.setAttribute('shadow-intensity', '1.1');
      mv.setAttribute('shadow-softness', '0.8');
      mv.setAttribute('exposure', '1.05');
      mv.setAttribute('camera-orbit', '0deg 58deg 0.62m');
      mv.setAttribute('interaction-prompt', 'none');
      mv.setAttribute('auto-rotate-delay', '0');
      mv.setAttribute('rotation-per-second', '18deg');
      const b = D.createElement('button'); b.slot = 'ar-button'; b.className = 'ar__btn'; b.type = 'button'; b.textContent = 'Ver na minha mesa';
      mv.appendChild(b);
      box.prepend(mv);
      mv.addEventListener('ar-status', (e) => { if (e.detail.status === 'failed') hint.textContent = 'Seu aparelho não abriu a câmera. Num celular recente funciona.'; });
      setTimeout(() => { if (!mv.canActivateAR) hint.innerHTML = 'Arraste pra girar a pizza de 30 cm. No celular, o botão <b>Ver na minha mesa</b> abre a câmera e coloca a pizza na sua mesa.'; }, 1500);
    } catch (e) { hint.textContent = 'Não deu pra carregar o 3D aqui. No celular funciona.'; }
  }, { rootMargin: '0px 60% 0px 60%' });
}

/* 03: combinações que aumentam o pedido */
function combo(gsap) {
  const add = $('#combo-add'), add2 = $('#combo-add2'), sug = $('#combo-sug'), tot = $('#combo-tot'), up = $('#combo-up');
  let v = 0;
  const show = (to) => { const o = { v }; gsap.to(o, { v: to, duration: 0.6, ease: 'power2.out', onUpdate: () => { tot.textContent = brl(o.v); } }); v = to; };
  add.addEventListener('click', () => { if (v) return; show(32); add.textContent = 'No pedido ✓'; setTimeout(() => sug.classList.add('is-on'), 350); });
  add2.addEventListener('click', () => { if (v !== 32) return; show(60); add2.textContent = 'Adicionado ✓'; up.textContent = '+88% no pedido'; gsap.fromTo(up, { scale: 0.6, opacity: 0 }, { scale: 1, opacity: 1, duration: 0.5, ease: 'back.out(2.5)' }); });
}

/* 04: uma marca de exemplo desenhada em 2D e com volume em 3D */
function logo3d(gsap) {
  const box = $('#logo3d'), inn = $('#logo3d-in');
  const svg = (cls, color) => `<svg class="${cls}" viewBox="0 0 200 200"><g fill="none" stroke="${color}" stroke-width="7" stroke-linecap="round"><circle cx="100" cy="88" r="34"/><path d="M100 30v-14M100 160v-14M42 88H28M172 88h-14M59 47l-10-10M151 139l-10-10M141 47l10-10M49 139l10-10"/></g><text x="100" y="190" text-anchor="middle" font-family="Geist, sans-serif" font-weight="800" font-size="30" letter-spacing="-1" fill="${color === 'url(#lg)' ? '#0a0a0a' : color}">AURORA</text><defs><linearGradient id="lg" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#ff8a1f"/><stop offset="1" stop-color="#ff3b24"/></linearGradient></defs></svg>`;
  const LAYERS = 14;
  let h = '';
  for (let i = LAYERS; i > 0; i--) h += svg('l3', i === LAYERS ? '#7a2a10' : '#c2410c').replace('<svg', `<svg style="transform:translateZ(${-i * 1.6}px);opacity:${0.5 + (1 - i / LAYERS) * 0.5}"`);
  h += svg('front', 'url(#lg)');
  inn.innerHTML = h;
  const front = $('.front', inn);
  const paths = $$('circle, path', front);
  paths.forEach((p) => { const L = Math.ceil(p.getTotalLength()) + 2; p.style.strokeDasharray = L; p.style.strokeDashoffset = L; });
  gsap.set($$('.l3', inn), { opacity: 0 });
  const txt = $('text', front); gsap.set(txt, { opacity: 0 });
  onceSeen(box, () => {
    const tl = gsap.timeline();
    tl.to(paths, { strokeDashoffset: 0, duration: 1, stagger: 0.05, ease: 'power2.inOut' })
      .to(txt, { opacity: 1, duration: 0.4 }, '-=0.3')
      .to($$('.l3', inn), { opacity: (i) => 0.5 + (i / LAYERS) * 0.5, duration: 0.5, stagger: 0.02 }, '+=0.1')
      .fromTo(inn, { rotationY: 0 }, { rotationY: -28, rotationX: 12, duration: 1.2, ease: 'power3.inOut' }, '<');
  }, { threshold: 0.4 });
  let down = false, sx = 0, ry = -28, rx = 12;
  box.addEventListener('pointerdown', (e) => { down = true; sx = e.clientX; box.setPointerCapture(e.pointerId); });
  box.addEventListener('pointermove', (e) => {
    if (down) { ry += (e.clientX - sx) * 0.5; sx = e.clientX; gsap.to(inn, { rotationY: ry, duration: 0.3 }); }
    else if (!coarse) { const r = box.getBoundingClientRect(); gsap.to(inn, { rotationY: ry + ((e.clientX - r.left) / r.width - 0.5) * 30, rotationX: rx - ((e.clientY - r.top) / r.height - 0.5) * 20, duration: 0.6 }); }
  });
  ['pointerup', 'pointercancel'].forEach((ev) => box.addEventListener(ev, () => { down = false; }));
}

/* 05: quanto vai pra plataforma em um ano */
function fees() {
  const r = $('#taxa-r'), v = $('#taxa-v'), o = $('#taxa-o');
  const upd = () => { const n = +r.value; v.textContent = brl(n) + ' por mês'; o.textContent = brl(n * 0.23 * 12); };
  r.addEventListener('input', upd); upd();
}

/* 06: visual de streaming com vídeo no destaque */
function flix() {
  const v = $('.flix__hero video');
  whileSeen($('.flix'), () => { if (!v.src) v.src = v.dataset.src; playSafe(v); }, () => v.pause(), { rootMargin: '0px 30% 0px 30%' });
}

/* 07: antes e depois arrastando */
function beforeAfter() {
  const box = $('#ba'), r = $('#ba-r');
  const upd = () => box.style.setProperty('--x', r.value + '%');
  r.addEventListener('input', upd); upd();
}

/* 08: SEO, o seu negócio sobe na lista */
function seo(gsap) {
  const list = $('#seo-list'), you = $('.is-you', list), others = $$('li:not(.is-you)', list);
  $$('[data-seo]').forEach((b) => b.addEventListener('click', () => {
    $$('[data-seo]').forEach((x) => x.classList.toggle('is-on', x === b));
    const on = b.dataset.seo === '1';
    const step = you.offsetHeight + 8;
    gsap.to(you, { y: on ? -step * 3 : 0, duration: 0.8, ease: 'expo.inOut' });
    others.forEach((o, i) => gsap.to(o, { y: on && i >= 1 ? step : 0, duration: 0.8, ease: 'expo.inOut' }));
  }));
}

/* 09: o funil dos anúncios contando */
function ads(gsap) {
  const bs = $$('#ads b');
  onceSeen($('#ads'), () => bs.forEach((b, i) => {
    const to = +b.dataset.to, pre = b.dataset.pre || '', o = { v: 0 };
    gsap.to(o, { v: to, duration: 1.4, delay: i * 0.25, ease: 'power3.out', onUpdate: () => { b.textContent = pre + Math.round(o.v).toLocaleString('pt-BR'); } });
  }), { threshold: 0.4 });
}

/* 10: o mesmo negócio, antes e depois do texto certo */
function copy(gsap) {
  const t = $('#copy-t');
  const TXT = ['Bolos caseiros. Encomendas pelo WhatsApp.', 'O bolo de morango que esgota antes das 11h. Encomende hoje e retire amanhã.'];
  $$('[data-copy]').forEach((b) => b.addEventListener('click', () => {
    $$('[data-copy]').forEach((x) => x.classList.toggle('is-on', x === b));
    scramble(gsap, t, TXT[+b.dataset.copy], { duration: 0.9 });
  }));
  onceSeen(t, () => setTimeout(() => { const b = $('[data-copy="1"]'); if (!b.classList.contains('is-on')) b.click(); }, 1600), { threshold: 0.6 });
}
