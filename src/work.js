// Portfólio: um cliente por tela, andando para o lado. Cada um com o que foi feito,
// o que mudou, o site no notebook e no celular, e pontos pra tocar e ver o detalhe.
import { $, $$, D, clamp, whileSeen, mqMobile, coarse, isReduce, playSafe } from './util.js';

const CASES = [
  {
    id: 'bolsa', word: 'VITRINE', bg: '#f3efe8', fg: '#151515', k: 'Loja de bolsas', n: 'Bolsa & Verso',
    l: 'Uma vitrine com cara de grife que monta o pedido sozinha e manda direto pro WhatsApp.',
    t: ['Fotos grandes e espaço em branco: cara de marca grande', '57 produtos com busca na hora', 'Sacola que mostra o total e monta o pedido', 'Pedido no WhatsApp da loja, sem taxa de plataforma'],
    r: 'A cliente escolhe sozinha, a qualquer hora, e o pedido chega pronto no WhatsApp da loja.',
    m: 'bolsa-m', d: 'bolsa-d',
    hot: [[0.5, 0.2, 'Busca entre os 57 produtos'], [0.5, 0.62, 'Adicionar e ver o total na hora']]
  },
  {
    id: 'drinks', word: 'DRINKS', bg: '#140a1a', fg: '#ffffff', k: 'Bar · cardápio digital', n: 'Mitte · cardápio',
    l: 'O drink sugere a porção, a porção sugere o drink. Um cardápio que ajuda a vender.',
    t: ['Neon e cores da casa em cada tela', 'Abre na hora pelo QR Code da mesa, sem PDF', 'Categorias em um toque e busca por nome', 'Sugestão do que pedir junto em cada item'],
    r: 'Cada item mostra o que combina com ele, então quem pede um drink já vê a porção que vai bem.',
    m: 'cardapio-m', d: 'cardapio-d',
    hot: [[0.5, 0.3, 'Categorias da casa num toque'], [0.5, 0.7, 'Sugestão do que vai bem junto']]
  },
  {
    id: 'reservas', word: 'RESERVA', bg: '#1c0b1f', fg: '#ffffff', k: 'Bar · reservas de aniversário', n: 'Mitte · reservas',
    l: 'Reserva de aniversário em seis passos, a qualquer hora, sem troca de mensagens.',
    t: ['Uma pergunta por tela, do nome ao WhatsApp', 'Resumo pra conferir antes de enviar', 'Painel pra confirmar e chamar o cliente com um toque', 'Fotos do ambiente pra convencer o grupo'],
    r: 'Mais de 500 pedidos de aniversário organizados desde abril, sem planilha.',
    m: 'aniv-m2', p: 'aniv-m-r', d: 'mitte-d',
    hot: [[0.5, 0.45, 'Uma pergunta por vez'], [0.5, 0.78, 'Resumo antes de confirmar']]
  },
  {
    id: 'pet', word: 'PET', bg: '#ff9d24', fg: '#1b0f00', k: 'Pet shop, day care e hotel', n: 'Zoobotica Pet Shop',
    l: 'Serviços com preço à mostra e pedido no WhatsApp: o tutor decide sem precisar perguntar.',
    t: ['Catálogo em cartões grandes com foto', 'Day care, hotel, banho e passeio com preço', 'Extras com um toque pra aumentar o pedido', 'Horário, contato e serviços num link só'],
    r: 'O tutor vê os preços sozinho e já chama no WhatsApp com o pedido montado.',
    m: 'pet-m', p: 'pet-m-r', d: 'pet-d',
    hot: [[0.5, 0.4, 'Categorias em cartões grandes'], [0.78, 0.18, 'Preço de cada serviço']]
  },
  {
    id: 'escola', word: 'ESCOLA', bg: '#e9f4fb', fg: '#13254a', k: 'Escola de natação e hidroterapia', n: 'Acqua Fisio Fortunata',
    l: 'A piscina aquecida de Osasco aparece pra quem procura aula de natação, com aula experimental em um toque.',
    t: ['Vídeo da piscina logo na abertura', 'Turmas por idade, do bebê ao adulto', 'Tour pela estrutura e acessibilidade', 'Aula experimental marcada pelo WhatsApp'],
    r: 'Pais e alunos tiram as dúvidas no site e já chamam pra marcar a aula experimental.',
    m: 'acqua-m', d: 'acqua-d',
    hot: [[0.5, 0.25, 'Aula experimental em 1 toque'], [0.5, 0.75, 'Turmas por idade']]
  }
];

export function work(gsap, ScrollTrigger) {
  const sec = $('#real');
  const track = $('#real-track');
  const nav = $('#real-nav');
  const mob = mqMobile.matches;
  const lite = !!(navigator.connection && (navigator.connection.saveData || /2g/.test(navigator.connection.effectiveType || '')));

  const panels = CASES.map((c, i) => {
    const p = D.createElement('article');
    p.className = 'rp rp--case'; p.id = 'case-' + c.id;
    p.style.setProperty('--bgc', c.bg); p.style.setProperty('--fgc', c.fg);
    const rgb = [1, 3, 5].map((k) => parseInt(c.bg.slice(k, k + 2), 16));
    if (0.2126 * rgb[0] + 0.7152 * rgb[1] + 0.0722 * rgb[2] < 110) p.dataset.dark = '1';
    p.innerHTML = `
      <p class="rp__word" aria-hidden="true">${c.word}</p>
      <div class="rp__in">
        <div class="rp__txt">
          <p class="rp__k">${String(i + 1).padStart(2, '0')} / ${String(CASES.length).padStart(2, '0')} · ${c.k}</p>
          <h3 class="rp__name">${c.n}</h3>
          <p class="rp__line">${c.l}</p>
          <ol class="rp__time" aria-label="O que a gente fez">${c.t.map((x) => `<li>${x}</li>`).join('')}</ol>
          <p class="rp__res"><b>O que mudou</b>${c.r}</p>
        </div>
        <div class="rp__dev">
          <div class="rp__devin">
            <div class="mac" aria-hidden="true"><div class="mac__lid"><div class="mac__scr"><video muted playsinline loop preload="none" poster="/media/${c.d}.jpg" data-src="/media/${c.d}${lite || mob ? '-s' : ''}.mp4"></video></div></div><div class="mac__base"></div></div>
            <div class="rp__phone"><div class="phone"><div class="phone__scr"><video muted playsinline loop preload="none" poster="/media/${c.p || c.m}.jpg" data-src="/media/${c.m}${lite ? '-s' : ''}.mp4" aria-label="Site da ${c.n} no celular"></video></div><i class="phone__island"></i></div>
              ${c.hot.map((h, k) => `<button class="hot" type="button" style="left:${h[0] * 100}%;top:${h[1] * 100}%" aria-label="${h[2]}" data-k="${k}">+</button><p class="hot__tip" style="left:${h[0] * 100 > 50 ? 'auto' : 'calc(' + h[0] * 100 + '% + 26px)'};${h[0] * 100 > 50 ? 'right:calc(' + (100 - h[0] * 100) + '% + 26px)' : ''};top:calc(${h[1] * 100}% - 20px)" data-k="${k}">${h[2]}</p>`).join('')}
            </div>
          </div>
        </div>
      </div>`;
    track.appendChild(p);
    const b = D.createElement('button'); b.type = 'button'; b.textContent = c.n; nav.appendChild(b);
    return { p, b, c };
  });

  // pontos que mostram o detalhe ao tocar
  panels.forEach(({ p }) => {
    $$('.hot', p).forEach((h) => {
      const tip = $(`.hot__tip[data-k="${h.dataset.k}"]`, p);
      const tog = (on) => tip.classList.toggle('is-on', on);
      h.addEventListener('click', (e) => { e.stopPropagation(); const on = !tip.classList.contains('is-on'); $$('.hot__tip', p).forEach((t) => t.classList.remove('is-on')); tog(on); });
      if (!coarse) { h.addEventListener('pointerenter', () => tog(true)); h.addEventListener('pointerleave', () => tog(false)); }
    });
  });

  const vids = (p) => $$('video', p);
  const load = (v) => { if (v && !v.src) { v.src = v.dataset.src; v.preload = 'auto'; } };
  // no celular, as etapas do que foi feito passam uma por vez no case que está na tela
  let tick = 0;
  function steps(p) {
    clearInterval(tick);
    if (!p || !mqMobile.matches) return;
    const lis = $$('.rp__time li', p); let k = 0;
    const show = () => lis.forEach((li, j) => li.classList.toggle('is-on', j === k));
    show();
    tick = setInterval(() => { k = (k + 1) % lis.length; show(); }, 2600);
  }
  let cur = -1;
  function activate(i) {
    if (i === cur) return; cur = i;
    steps(panels[i] && panels[i].p);
    panels.forEach(({ p, b }, k) => {
      b.classList.toggle('is-on', k === i);
      vids(p).forEach((v) => { if (k === i) { load(v); playSafe(v); } else v.pause(); });
      if (k === i + 1) vids(p).forEach(load);
    });
    const on = panels[i] && panels[i].b;
    if (on && nav.scrollWidth > nav.clientWidth) nav.scrollTo({ left: on.offsetLeft - 20, behavior: 'smooth' });
  }

  const N = panels.length; // além do painel de abertura
  let st = null;
  if (!isReduce()) {
    const tween = gsap.to(track, { xPercent: 0, x: () => -innerWidth * N, ease: 'none' });
    st = ScrollTrigger.create({
      trigger: sec, start: 'top top', end: () => '+=' + Math.round(innerWidth * N * (mob ? 1.25 : 0.9)), pin: '.real__pin', scrub: 0.6, animation: tween, invalidateOnRefresh: true,
      // no toque, cada case para inteiro na tela (no computador a rolagem macia já resolve)
      snap: coarse ? { snapTo: 1 / N, duration: { min: 0.25, max: 0.7 }, delay: 0.06, ease: 'power2.inOut' } : false,
      onUpdate(self) { const f = self.progress * N; activate(clamp(Math.round(f) - 1, 0, N - 1)); },
      onLeave() { panels.forEach(({ p }) => vids(p).forEach((v) => v.pause())); clearInterval(tick); cur = -1; },
      onLeaveBack() { panels.forEach(({ p }) => vids(p).forEach((v) => v.pause())); clearInterval(tick); cur = -1; },
      onEnter() { activate(0); }
    });
    // cada painel entra com os aparelhos girando em 3D e o texto subindo
    panels.forEach(({ p }) => {
      const dev = $('.rp__devin', p), txt = $$('.rp__txt > *', p), word = $('.rp__word', p);
      gsap.fromTo(dev, { rotationY: -38, rotationX: 10, x: 160, opacity: 0.2 }, { rotationY: -10, rotationX: 4, x: 0, opacity: 1, ease: 'power2.out', scrollTrigger: { trigger: p, containerAnimation: tween, start: 'left 85%', end: 'left 15%', scrub: true } });
      gsap.fromTo(txt, { x: 120, opacity: 0 }, { x: 0, opacity: 1, stagger: 0.06, ease: 'power2.out', scrollTrigger: { trigger: p, containerAnimation: tween, start: 'left 75%', end: 'left 20%', scrub: true } });
      gsap.fromTo(word, { xPercent: 30 }, { xPercent: -20, ease: 'none', scrollTrigger: { trigger: p, containerAnimation: tween, start: 'left right', end: 'right left', scrub: true } });
      gsap.fromTo($('.rp__phone', p), { y: 60 }, { y: -20, ease: 'none', scrollTrigger: { trigger: p, containerAnimation: tween, start: 'left right', end: 'right left', scrub: true } });
    });
  } else {
    track.style.flexDirection = 'column';
    panels.forEach(({ p }) => { p.style.height = 'auto'; p.style.minHeight = '100vh'; vids(p).forEach(load); });
  }

  nav.addEventListener('click', (e) => {
    const k = panels.findIndex(({ b }) => b === e.target); if (k < 0 || !st) return;
    const y = st.start + ((k + 1) / N) * (st.end - st.start) + 2;
    window.__lenis ? window.__lenis.scrollTo(y, { duration: 1.3 }) : scrollTo({ top: y, behavior: 'smooth' });
  });

  // inclinação 3D acompanhando o mouse
  if (!coarse && !isReduce()) {
    panels.forEach(({ p }) => {
      // gira o contêiner de fora, pra não brigar com a entrada que acompanha a rolagem
      const dev = $('.rp__dev', p);
      gsap.set(dev, { transformPerspective: 1600 });
      const ry = gsap.quickTo(dev, 'rotationY', { duration: 0.8, ease: 'power3.out' });
      const rx = gsap.quickTo(dev, 'rotationX', { duration: 0.8, ease: 'power3.out' });
      p.addEventListener('pointermove', (e) => { const r = p.getBoundingClientRect(); ry(((e.clientX - r.left) / r.width - 0.5) * 14); rx(-((e.clientY - r.top) / r.height - 0.5) * 8); });
    });
  }
}
