import { $, $$, D, GL, clamp, words, scramble, whileSeen, onceSeen, mqMobile, coarse, isReduce } from './util.js';
import { makeRain } from './rain.js';

/* ---------- topo: borda ao rolar e tema escuro sobre as partes pretas ---------- */
export function header() {
  const hd = $('#hd');
  // partes pretas e os cases de fundo escuro (que andam para o lado)
  const dark = [$('#escolha'), $('#fim'), ...$$('.rp[data-dark]')];
  const set = () => {
    const x = innerWidth / 2;
    hd.classList.toggle('is-scrolled', scrollY > 8);
    hd.classList.toggle('is-dark', dark.some((el) => { const r = el.getBoundingClientRect(); return r.top < 40 && r.bottom > 40 && r.left < x && r.right > x; }));
  };
  // as faixas laterais continuam andando um pouco depois que a rolagem para: confere por mais um instante
  let raf = 0, until = 0;
  const loop = () => { set(); raf = performance.now() < until ? requestAnimationFrame(loop) : 0; };
  addEventListener('scroll', () => { until = performance.now() + 900; if (!raf) raf = requestAnimationFrame(loop); }, { passive: true });
  set();
}

/* ---------- mundo branco infinito: chão que corre e letras flutuando em camadas ---------- */
export function world(gsap) {
  const cv = $('#world-cv');
  const ctx = cv.getContext('2d');
  const floor = $('.world__floor');
  const dpr = Math.min(devicePixelRatio || 1, 1.5);
  let W = 0, H = 0, parts = [], mx = 0, my = 0;
  const G = '01アイウエオカキクケコサシスセソ<>/{}=+';
  function size() {
    W = innerWidth; H = innerHeight; cv.width = W * dpr; cv.height = H * dpr; ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    const n = Math.round((W * H) / (mqMobile.matches ? 26000 : 18000));
    parts = Array.from({ length: n }, () => ({ x: Math.random() * W, y: Math.random() * H, z: 0.25 + Math.random() * 0.9, c: G[(Math.random() * G.length) | 0], t: Math.random() * 100 }));
  }
  size(); addEventListener('resize', size);
  if (!coarse) addEventListener('pointermove', (e) => { mx = e.clientX / W - 0.5; my = e.clientY / H - 0.5; }, { passive: true });
  let last = scrollY, raf = 0;
  function frame() {
    raf = requestAnimationFrame(frame);
    const dy = scrollY - last; last = scrollY;
    ctx.clearRect(0, 0, W, H);
    ctx.font = '500 14px "Geist Mono", monospace';
    for (const p of parts) {
      p.y -= dy * p.z * 0.35 + 0.08 * p.z;
      if (p.y < -20) { p.y = H + 20; p.x = Math.random() * W; }
      if (p.y > H + 20) { p.y = -20; p.x = Math.random() * W; }
      p.t += 0.02; if (Math.random() < 0.004) p.c = G[(Math.random() * G.length) | 0];
      const x = p.x + mx * -40 * p.z, y = p.y + my * -30 * p.z;
      ctx.globalAlpha = 0.05 + p.z * 0.07;
      ctx.fillStyle = p.z > 0.95 ? '#0a9e3a' : '#0a0a0a';
      ctx.save(); ctx.translate(x, y); ctx.scale(p.z, p.z); ctx.fillText(p.c, 0, 0); ctx.restore();
    }
    ctx.globalAlpha = 1;
    floor.style.setProperty('--fy', (scrollY * 0.5) % 90 + 'px');
  }
  if (!isReduce()) frame(); else floor.style.opacity = 0.6;
  // o chão some atrás das partes escuras e dos textos longos
  const vis = () => { const pick = $('#escolha').getBoundingClientRect(); const end = $('#fim').getBoundingClientRect(); const dark = (pick.top < innerHeight && pick.bottom > 0) || end.top < innerHeight * 0.9; floor.style.setProperty('--fo', dark ? 0 : 1); };
  addEventListener('scroll', vis, { passive: true }); vis();
  return { stop: () => cancelAnimationFrame(raf) };
}

/* ---------- 2: a nota fiscal dos investimentos e a pergunta ---------- */
export function invest(gsap, ScrollTrigger) {
  const q = $('#inv-t');
  const ws = words(q);
  const items = $$('.receipt__l li');
  if (isReduce()) return;
  gsap.set(items, { opacity: 0, y: -16 });
  ScrollTrigger.create({
    trigger: '#receipt', start: 'top 75%', once: true,
    onEnter() {
      const tl = gsap.timeline();
      tl.from('#receipt', { y: -60, clipPath: 'inset(0 0 100% 0)', duration: 0.9, ease: 'power2.out' })
        .to(items, { opacity: 1, y: 0, duration: 0.35, stagger: 0.22, ease: 'power2.out' }, 0.3)
        .fromTo(items[items.length - 1], { x: 0 }, { x: 8, duration: 0.06, yoyo: true, repeat: 5 }, '>');
    }
  });
  ScrollTrigger.create({
    trigger: q, start: 'top 80%', end: 'bottom 45%', scrub: true,
    onUpdate(self) { const k = self.progress * (ws.length + 2); ws.forEach((w, i) => { w.style.color = i < k ? 'var(--ink)' : ''; }); }
  });
}

/* ---------- 3: o celular, o amigo comum. Um dado por vez ---------- */
export function attention(gsap, ScrollTrigger) {
  const now = $('#attn-now');
  now.textContent = coarse ? 'Inclusive agora, lendo isso.' : 'E ele está aí do lado, né?';
  const stats = $$('.stat');
  const intro = $('.attn__intro');
  const endEl = $('#attn-end');
  if (isReduce()) { stats.forEach((s) => (s.style.opacity = 1)); return; }
  const N = stats.length;
  const tl = gsap.timeline({ defaults: { ease: 'none' }, scrollTrigger: { trigger: '#atencao', start: 'top top', end: () => '+=' + Math.round(innerHeight * (N + 2) * 0.62), pin: '.attn__pin', scrub: 0.5 } });
  tl.fromTo(intro, { opacity: 0, y: 40 }, { opacity: 1, y: 0, duration: 0.4 }, 0)
    .to(intro, { opacity: 0.18, y: -10, scale: 0.92, duration: 0.4 }, 0.8);
  stats.forEach((s, i) => {
    const at = 1 + i;
    tl.fromTo(s, { opacity: 0, y: 70, filter: 'blur(8px)' }, { opacity: 1, y: 0, filter: 'blur(0px)', duration: 0.32 }, at);
    const viz = $('.stat__viz > *', s);
    if (i === 0) tl.fromTo($('.clock__arc', s), { strokeDasharray: '0 24' }, { strokeDasharray: '5.25 24', duration: 0.45 }, at + 0.1);
    if (i === 1) tl.fromTo(viz, { scale: 0.3, rotation: -40 }, { scale: 1, rotation: 0, duration: 0.4, ease: 'back.out(2)' }, at + 0.05);
    if (i === 2) tl.fromTo($$('.bars2 i', s), { '--g': 0 }, { '--g': 1, duration: 0.4, stagger: 0.12 }, at + 0.05);
    if (i === 3) tl.fromTo(viz, { scale: 0.2, y: 40 }, { scale: 1, y: 0, duration: 0.4, ease: 'back.out(2.2)' }, at + 0.05);
    if (i === 4) $$('.stars5 svg', s).forEach((st, k) => tl.call(() => st.classList.toggle('is-on', tl.time() >= at + 0.08 + k * 0.06), null, at + 0.08 + k * 0.06));
    if (i === 5) tl.call(() => viz.classList.toggle('is-on', tl.time() >= at + 0.2), null, at + 0.2);
    if (i < N - 1) tl.to(s, { opacity: 0, y: -60, filter: 'blur(6px)', duration: 0.28 }, at + 0.72);
    else tl.to(s, { opacity: 0, y: -60, duration: 0.28 }, at + 0.72);
  });
  tl.to(intro, { opacity: 0, duration: 0.2 }, N + 0.7)
    .fromTo(endEl, { opacity: 0, y: 50 }, { opacity: 1, y: 0, duration: 0.35 }, N + 1)
    .to({}, { duration: 0.6 }, N + 1.35);
}

/* ---------- 4: objeções que se decodificam sozinhas, em loop ---------- */
export function objections(gsap) {
  const list = $$('#obj-list li').map((li) => ['“' + $('q', li).textContent + '”', $('span', li).textContent]);
  const line = $('#obj-line');
  const dotsWrap = $('#obj-dots');
  const dots = list.map((_, i) => { const b = D.createElement('button'); b.type = 'button'; b.setAttribute('aria-label', 'Objeção ' + (i + 1)); b.innerHTML = '<i></i>'; dotsWrap.appendChild(b); return b; });
  const esc = (c) => (c === '<' ? '&lt;' : c === '>' ? '&gt;' : c === '&' ? '&amp;' : c);
  if (isReduce()) { line.innerHTML = '<span class="term__in">' + list.map(([q, a]) => `<span class="o">${q}</span><br><span class="n">${a}</span>`).join('<br><br>') + '</span>'; return; }
  // cada par: digita (≈1,1 s), risca (0,45 s), decodifica (1,2 s) e fica na tela pra ler (2,8 s)
  const jitter = list.map(([q, a]) => Array.from({ length: Math.max(q.length, a.length) }, () => Math.random()));
  const D1 = 0.035, PAUSE = 0.45, STRIKE = 0.45, DEC = 1.25, HOLD = 3.0;
  let i = 0, t = 0, last = 0, on = false, hover = false, raf = 0;
  const dur = (k) => list[k][0].length * D1 + PAUSE + STRIKE + DEC + HOLD;
  function render() {
    const [q, a] = list[i];
    const T1 = q.length * D1, T2 = T1 + PAUSE, T3 = T2 + STRIKE, T4 = T3 + DEC;
    let h = '';
    if (t < T1) h = '<span class="o">' + q.slice(0, Math.round(t / D1)).split('').map(esc).join('') + '</span><i class="cur"></i>';
    else if (t < T2) h = '<span class="o">' + q.split('').map(esc).join('') + '</span><i class="cur"></i>';
    else if (t < T3) { const n = Math.round(((t - T2) / STRIKE) * q.length); h = '<span class="x">' + q.slice(0, n).split('').map(esc).join('') + '</span><span class="o">' + q.slice(n).split('').map(esc).join('') + '</span>'; }
    else if (t < T4) {
      const f = (t - T3) / DEC, L = Math.max(q.length, a.length), jj = jitter[i];
      for (let j = 0; j < L; j++) {
        const r = 0.08 + (j / L) * 0.6 + jj[j] * 0.25;
        if (f >= r) h += '<span class="n">' + esc(a[j] || '') + '</span>';
        else if (f >= r - 0.2) h += a[j] === ' ' || q[j] === ' ' ? ' ' : '<span class="gl">' + esc(GL[(Math.random() * GL.length) | 0]) + '</span>';
        else h += q[j] ? '<span class="x">' + esc(q[j]) + '</span>' : '';
      }
    } else h = '<span class="n">' + a.split('').map(esc).join('') + '</span>';
    line.innerHTML = '<span class="term__in">' + h + '</span>';
    dots.forEach((d, k) => d.firstChild.style.setProperty('--p', k < i ? 1 : k === i ? clamp(t / dur(i)) : 0));
  }
  function frame(now) {
    raf = requestAnimationFrame(frame);
    const dt = Math.min(0.1, (now - (last || now)) / 1000); last = now;
    if (!hover) t += dt;
    if (t >= dur(i)) { i = (i + 1) % list.length; t = 0; if (i === 0) dots.forEach((d) => d.firstChild.style.setProperty('--p', 0)); }
    render();
  }
  // a caixa fica com a altura da frase mais longa: o texto muda e nada abaixo sai do lugar
  function fit() {
    line.style.minHeight = '';
    let m = 0;
    list.forEach(([q, a]) => [q, a].forEach((x) => { line.innerHTML = '<span class="term__in"><span class="n">' + x.split('').map(esc).join('') + '</span><i class="cur"></i></span>'; m = Math.max(m, line.offsetHeight); }));
    line.style.minHeight = m + 'px';
    render();
  }
  fit();
  addEventListener('resize', fit);
  D.fonts && D.fonts.ready.then(fit);
  dots.forEach((d, k) => d.addEventListener('click', () => { i = k; t = 0; render(); }));
  const term = $('#term');
  term.addEventListener('pointerenter', () => { hover = !coarse; });
  term.addEventListener('pointerleave', () => { hover = false; });
  whileSeen(term, () => { if (on) return; on = true; last = 0; raf = requestAnimationFrame(frame); }, () => { on = false; cancelAnimationFrame(raf); }, { threshold: 0.3 });
  gsap.from('.obj__t', { opacity: 0, y: 50, duration: 1, ease: 'expo.out', scrollTrigger: { trigger: '#obj', start: 'top 75%', once: true } });
  gsap.from('#term', { opacity: 0, y: 80, scale: 0.96, duration: 1.1, ease: 'expo.out', scrollTrigger: { trigger: '#obj', start: 'top 65%', once: true } });
}

/* ---------- 6: o que custa ficar de fora ---------- */
export function cost(gsap, ScrollTrigger) {
  const ns = $$('.cost__n');
  if (isReduce()) return;
  gsap.from('#cost-t', { opacity: 0, y: 50, duration: 1, ease: 'expo.out', scrollTrigger: { trigger: '#custo', start: 'top 75%', once: true } });
  gsap.from('.cost__c, .cost__q', { opacity: 0, y: 70, duration: 1, stagger: 0.12, ease: 'expo.out', scrollTrigger: { trigger: '.cost__grid', start: 'top 80%', once: true } });
  onceSeen($('.cost__grid'), () => ns.forEach((n) => {
    const to = +n.dataset.to, pre = n.dataset.pre || '', suf = n.dataset.suf || '', o = { v: 0 };
    gsap.to(o, { v: to, duration: 1.6, ease: 'power3.out', onUpdate: () => { n.textContent = pre + Math.round(o.v) + suf; } });
  }), { threshold: 0.3 });
}

/* ---------- 8: a conversa no WhatsApp ---------- */
export function how(gsap) {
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
    else { d.className = 'msg' + (m.out ? ' msg--out' : ''); d.innerHTML = (m.card ? '<span class="msg__card"><i></i><b>Prévia do site</b><span>Doce Ponto Confeitaria</span></span>' : '') + m.h + '<small>' + m.t + '</small>'; }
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
        await wait(m.typing); if (id !== run) return;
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

/* ---------- 10: dúvidas com abertura suave ---------- */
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
  if (isReduce()) return;
  const rain = makeRain($('#end-rain'), { size: mqMobile.matches ? 14 : 18, speed: 0.6, fade: 0.07 });
  whileSeen($('#fim'), () => rain.start(), () => rain.stop());
  addEventListener('resize', () => rain.resize());
  gsap.from('.end__t', { opacity: 0, y: 60, duration: 1.2, ease: 'expo.out', scrollTrigger: { trigger: '#fim', start: 'top 70%', once: true } });
}
