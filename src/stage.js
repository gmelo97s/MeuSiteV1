// Abertura + busca simulada numa cena só, presa na tela enquanto a pessoa rola.
// O celular nasce espiando por baixo do título e vira o palco da busca.
import { $, $$, mqMobile } from './util.js';
import { makeRain } from './rain.js';

export const RAMOS = {
  comida: { q: 'restaurante perto de mim', n: ['Cantina Bella Nonna', 'Sabor da Vila', 'Bistrô Central'], k: ['aberto agora', 'fecha às 23h', 'aberto agora'], done: ['Reserva confirmada', 'Hoje, 20h · mesa para 4'] },
  beleza: { q: 'salão de beleza perto de mim', n: ['Studio Glamour', 'Espaço Bella', 'Salão Charme'], k: ['aberto agora', 'fecha às 20h', 'aberto agora'], done: ['Horário marcado', 'Sábado, 10h · corte e escova'] },
  saude: { q: 'dentista perto de mim', n: ['Clínica Sorriso Centro', 'OdontoVida', 'Consultório Dra. Paula'], k: ['aberto agora', 'fecha às 19h', 'aberto agora'], done: ['Consulta agendada', 'Quinta, 15h30 · avaliação'] },
  loja: { q: 'loja de roupas perto de mim', n: ['Boutique Aurora', 'Estilo & Cia', 'Moda Prime'], k: ['aberto agora', 'fecha às 22h', 'entrega hoje'], done: ['Pedido confirmado', 'Chega amanhã · R$ 289,90'] },
  pet: { q: 'pet shop perto de mim', n: ['Mundo Pet', 'Pet Center Vila', 'Amigo Fiel'], k: ['aberto agora', 'fecha às 19h', 'aberto agora'], done: ['Banho agendado', 'Amanhã, 9h · banho e tosa'] },
  fitness: { q: 'academia perto de mim', n: ['Studio Fit', 'Força Total', 'Corpo em Movimento'], k: ['aberto agora', 'aberto 24 horas', 'aberto agora'], done: ['Aula experimental marcada', 'Segunda, 7h'] },
  servico: { q: 'eletricista perto de mim', n: ['Eletro Express', 'Luz & Cia Serviços', 'Tomás Eletricista'], k: ['atende hoje', 'atende agora', 'atende hoje'], done: ['Visita agendada', 'Hoje, 16h · orçamento'] }
};

export function stage(gsap, ScrollTrigger) {
  const st = $('#top');
  const hero = $('#hero');
  const wrap = $('.stage__phone');
  const steps = $$('.step', st);
  const sim = $('.stage__sim');
  const lock = $('#lock');
  const notes = $$('.note', lock);
  const qEl = $('#srch-q');
  const res = $$('.res', st);
  const you = $('#res-you');
  const pins = $$('.mp', st);
  const done = $('#srch-done');
  const rainCv = $('#phone-rain');
  const chips = $$('#ramos .chip');
  let ramo = RAMOS.comida;
  let typed = 0;

  // relógio de verdade na tela de bloqueio: quebra a quarta parede
  const now = new Date();
  const dt = $('#lock-date'), tm = $('#lock-time');
  const tick = () => {
    const d = new Date();
    tm.textContent = d.toLocaleTimeString('pt-BR', { hour: '2-digit', minute: '2-digit' });
    dt.textContent = d.toLocaleDateString('pt-BR', { weekday: 'long', day: 'numeric', month: 'long' });
  };
  tick(); setTimeout(() => { tick(); setInterval(tick, 60000); }, (60 - now.getSeconds()) * 1000);

  function paint() {
    $$('[data-q]', st).forEach((e) => (e.textContent = ramo.q));
    $$('[data-n]', st).forEach((e) => (e.textContent = ramo.n[+e.dataset.n]));
    $$('[data-k]', st).forEach((e) => (e.textContent = ramo.k[+e.dataset.k]));
    $('#done-t').textContent = ramo.done[0];
    $('#done-s').textContent = ramo.n[0] + ' · ' + ramo.done[1];
    qEl.textContent = ramo.q.slice(0, Math.round(typed * ramo.q.length));
  }
  chips.forEach((c) => c.addEventListener('click', () => {
    chips.forEach((x) => { x.classList.toggle('is-on', x === c); x.setAttribute('aria-checked', x === c); });
    ramo = RAMOS[c.dataset.ramo];
    paint();
    // a notificação pisca para mostrar que mudou
    gsap.fromTo(notes[0], { scale: 0.94 }, { scale: 1, duration: 0.5, ease: 'back.out(3)' });
  }));
  paint();

  const reduce = document.documentElement.classList.contains('reduce');
  const rain = makeRain(rainCv, { size: 11, speed: 0.8, fade: 0.1 });

  // com "reduzir movimento" a cena continua presa à rolagem (quem rola é a pessoa), só sem a abertura animada
  if (reduce) gsap.set(notes, { opacity: 1 });

  gsap.set(done, { yPercent: 0, opacity: 0, scale: 0.85 });
  gsap.set(res, { opacity: 0, y: 24 });
  gsap.set(pins, { opacity: 0, scale: 0, transformOrigin: '50% 100%' });

  const mob = () => mqMobile.matches;
  // onde o celular fica no começo: espiando por baixo do título
  const peek = () => {
    const vh = innerHeight;
    const top = wrap.offsetTop;
    const pw = wrap.offsetWidth;
    const left = wrap.offsetLeft;
    return {
      x: mob() ? 0 : innerWidth / 2 - (left + pw / 2),
      y: vh * (mob() ? 0.87 : 0.8) - top
    };
  };

  const T = 10;
  const tl = gsap.timeline({
    defaults: { ease: 'none' },
    scrollTrigger: {
      trigger: st,
      start: 'top top',
      end: () => '+=' + Math.round(innerHeight * (mob() ? 4.6 : 5)),
      pin: true,
      scrub: 0.7,
      invalidateOnRefresh: true,
      onUpdate(self) {
        const t = self.progress * T;
        you.classList.toggle('glitch', t > 5.3 && t < 6.4);
        res[0].classList.toggle('is-pick', t > 6.5);
        if (!reduce && t > 7.9 && t < 10.2) rain.start(); else rain.stop();
        if (t > 7.6) rain.o.speed = 0.8 + (t - 7.6) * 0.6;
      }
    }
  });
  // a frase que sai some antes de a próxima entrar, nunca as duas juntas
  const inS = (el, at) => tl.fromTo(el, { opacity: 0, y: 46, clipPath: 'inset(0 0 100% 0)' }, { opacity: 1, y: 0, clipPath: 'inset(0 0 -20% 0)', duration: 0.42, ease: 'power3.out' }, at + 0.12);
  const outS = (el, at) => tl.to(el, { opacity: 0, y: -36, duration: 0.24, ease: 'power2.in' }, at - 0.05);
  const typing = { t: 0 };

  tl.fromTo(wrap, { x: () => peek().x, y: () => peek().y, rotateX: 0 }, { x: 0, y: 0, duration: 1.7, ease: 'power2.inOut' }, 0)
    .to(hero, { y: () => -innerHeight * 0.16, opacity: 0, duration: 1.1, ease: 'power1.in' }, 0)
    .to('.stage__floor', { opacity: 0, duration: 1.1 }, 0)
    .to(lock, { yPercent: -105, duration: 0.6, ease: 'power2.in' }, 1.35);
  inS(steps[0], 1.55);
  tl.to(sim, { opacity: 1, duration: 0.3 }, 1.7)
    .to(typing, { t: 1, duration: 1.4, onUpdate() { typed = typing.t; qEl.textContent = ramo.q.slice(0, Math.round(typed * ramo.q.length)); } }, 2.0);
  outS(steps[0], 3.55);
  inS(steps[1], 3.7);
  tl.to(pins, { opacity: 1, scale: 1, duration: 0.3, stagger: 0.12, ease: 'back.out(2)' }, 3.6)
    .to(res.slice(0, 3), { opacity: 1, y: 0, duration: 0.4, stagger: 0.2, ease: 'power2.out' }, 3.7);
  outS(steps[1], 4.95);
  inS(steps[2], 5.1);
  tl.to(you, { opacity: 1, y: 0, duration: 0.4, ease: 'power2.out' }, 5.0);
  outS(steps[2], 6.35);
  inS(steps[3], 6.5);
  tl.to(res[0], { scale: 1.04, duration: 0.25, ease: 'power2.out' }, 6.5)
    .to(res[0], { scale: 1, duration: 0.25 }, 6.78)
    .to(done, { opacity: 1, scale: 1, duration: 0.45, ease: 'back.out(1.6)' }, 6.95);
  outS(steps[3], 7.8);
  inS(steps[4], 7.95);
  tl.to(rainCv, { opacity: 1, duration: 0.7 }, 7.9)
    .to(sim, { opacity: 0, duration: 0.3 }, 7.9)
    .to(wrap, { y: () => -innerHeight * 0.04, scale: 0.97, duration: 1.1, ease: 'power1.inOut' }, 8.9)
    .to({}, { duration: 0.01 }, T);

  addEventListener('resize', () => rain.resize());

  // no computador o celular acompanha o mouse, de leve
  if (!mob() && matchMedia('(pointer: fine)').matches) {
    const ph = $('#phone-a');
    gsap.set(wrap, { perspective: 1400 });
    const rx = gsap.quickTo(ph, 'rotationX', { duration: 0.9, ease: 'power3.out' });
    const ry = gsap.quickTo(ph, 'rotationY', { duration: 0.9, ease: 'power3.out' });
    addEventListener('pointermove', (e) => {
      ry(((e.clientX / innerWidth) - 0.5) * 16);
      rx(((e.clientY / innerHeight) - 0.5) * -10);
    }, { passive: true });
  }

  // entrada do título depois do logo: palavra por palavra
  function intro() {
    const t = $('.hero__t');
    const ws = t.textContent.trim().split(' ');
    t.innerHTML = ws.map((w) => '<span class="w" style="display:inline-block">' + w + '</span>').join(' ');
    const itl = gsap.timeline();
    itl.from('.hero__eye', { opacity: 0, y: 20, duration: 0.7, ease: 'expo.out' }, 0)
      .from($$('.w', t), { opacity: 0, y: 60, rotateX: -50, transformOrigin: '50% 100%', duration: 1, stagger: 0.06, ease: 'expo.out' }, 0.08)
      .from('.hero__lead', { opacity: 0, y: 24, duration: 0.9, ease: 'expo.out' }, 0.45)
      .from('.hero__ask > *', { opacity: 0, y: 20, duration: 0.8, stagger: 0.08, ease: 'expo.out' }, 0.6)
      .from('.hero__cue', { opacity: 0, duration: 0.8 }, 0.9)
      .from(wrap.firstElementChild, { yPercent: 40, duration: 1.4, ease: 'expo.out' }, 0.2)
      .to(notes, { opacity: 1, y: 0, scale: 1, duration: 0.7, stagger: 0.55, ease: 'back.out(1.6)' }, 1.0);
    gsap.set(notes, { y: 30, scale: 0.96 });
    return itl;
  }
  return { intro };
}
