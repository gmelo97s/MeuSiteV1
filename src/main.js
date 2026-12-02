import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Lenis from 'lenis';
import { D, reduce, coarse } from './util.js';
import { boot } from './boot.js';
import { stage } from './stage.js';
import { header, say, nums, obj, work, how, pick, faq, end } from './scenes.js';
import { form } from './form.js';

gsap.registerPlugin(ScrollTrigger);
window.__ST = ScrollTrigger;
ScrollTrigger.config({ ignoreMobileResize: true });
const html = D.documentElement;
if (reduce) html.classList.add('reduce');
if ('scrollRestoration' in history) history.scrollRestoration = 'manual';
scrollTo(0, 0);

// rolagem macia no computador; no celular fica a rolagem nativa
let lenis = null;
if (!coarse && !reduce) {
  lenis = new Lenis({ lerp: 0.11, wheelMultiplier: 0.95 });
  lenis.on('scroll', ScrollTrigger.update);
  gsap.ticker.add((t) => lenis.raf(t * 1000));
  gsap.ticker.lagSmoothing(0);
  window.__lenis = lenis;
}

const lock = (on) => {
  html.classList.toggle('locked', on);
  if (lenis) on ? lenis.stop() : lenis.start();
};

const st = stage(gsap, ScrollTrigger);
say(gsap, ScrollTrigger);
nums(gsap, ScrollTrigger);
obj(gsap, ScrollTrigger);
work(gsap, ScrollTrigger);
how(gsap, ScrollTrigger);
pick(gsap, ScrollTrigger);
faq(gsap);
end(gsap);
header(ScrollTrigger); // por último: as cenas presas acima mudam a posição do rodapé
form(gsap, lenis);

// links internos passam pela rolagem macia
D.querySelectorAll('a[href^="#"]').forEach((a) => a.addEventListener('click', (e) => {
  const id = a.getAttribute('href');
  const t = id === '#top' ? 0 : D.querySelector(id);
  if (t === null) return;
  e.preventDefault();
  lenis ? lenis.scrollTo(t, { duration: 1.4 }) : scrollTo({ top: t === 0 ? 0 : t.getBoundingClientRect().top + scrollY, behavior: 'smooth' });
}));

lock(true);
boot(gsap, {
  done(skipped) {
    lock(false);
    D.getElementById('hd').classList.add('is-on');
    if (!skipped) st.intro();
    ScrollTrigger.refresh();
  }
});

D.fonts && D.fonts.ready.then(() => ScrollTrigger.refresh());
addEventListener('load', () => ScrollTrigger.refresh());
