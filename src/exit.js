// Pop-up de saída no estilo Matrix: aparece uma vez por visita quando a pessoa tenta ir embora.
import { $, $$, D, coarse, isReduce } from './util.js';
import { makeRain } from './rain.js';

export function exitIntent(gsap, lenis) {
  const box = $('#exit');
  const card = $('.exit__card', box);
  let rain = null, shown = false, armed = false, maxY = 0;
  try { shown = !!sessionStorage.getItem('codem-exit'); } catch (e) {}
  setTimeout(() => { armed = true; }, 15000);
  addEventListener('scroll', () => { maxY = Math.max(maxY, scrollY); }, { passive: true });

  function open() {
    if (shown || !armed || maxY < innerHeight * 1.2) return;
    if (!$('#qf').hidden || D.getElementById('boot')) return;
    shown = true; try { sessionStorage.setItem('codem-exit', '1'); } catch (e) {}
    box.hidden = false; D.documentElement.classList.add('locked'); lenis && lenis.stop();
    if (!isReduce()) {
      rain = rain || makeRain($('#exit-rain'), { size: 16, speed: 0.8 });
      rain.resize(); rain.start();
      gsap.fromTo(card, { scale: 0.86, opacity: 0, filter: 'blur(10px)' }, { scale: 1, opacity: 1, filter: 'blur(0px)', duration: 0.6, ease: 'expo.out' });
    }
    $('.btn', card).focus({ preventScroll: true });
  }
  function close() {
    box.hidden = true; D.documentElement.classList.remove('locked'); lenis && lenis.start(); rain && rain.stop();
  }
  // no computador: o mouse sai pelo topo da janela
  D.addEventListener('mouseout', (e) => { if (!e.relatedTarget && e.clientY <= 0) open(); });
  // no celular: subida rápida de volta pro topo depois de ter lido bastante
  if (coarse) {
    let ly = scrollY, lt = performance.now();
    addEventListener('scroll', () => {
      const t = performance.now(), v = (ly - scrollY) / Math.max(1, t - lt);
      if (v > 2.2 && scrollY < innerHeight * 2) open();
      ly = scrollY; lt = t;
    }, { passive: true });
  }
  $$('[data-exit-close]', box).forEach((b) => b.addEventListener('click', close));
  box.addEventListener('click', (e) => { if (e.target === box) close(); });
  box.addEventListener('keydown', (e) => { if (e.key === 'Escape') close(); });
  return { close };
}
