import { initPortfolio } from './portfolio.js';
import { initContact } from './contact.js';

initPortfolio();
initContact();

const dialog = document.querySelector('#reel-dialog');
const reel = document.querySelector('#reel-video');
document.querySelector('[data-reel]').addEventListener('click', (event) => {
  if (!dialog.showModal) return;
  event.preventDefault();
  if (!reel.getAttribute('src')) reel.src = event.currentTarget.href;
  dialog.showModal();
  reel.play().catch(() => {});
});
dialog.querySelector('[data-close]').addEventListener('click', () => dialog.close());
dialog.addEventListener('click', (event) => {
  if (event.target === dialog) dialog.close();
});
dialog.addEventListener('close', () => {
  reel.pause();
  reel.currentTime = 0;
});

const stage = document.querySelector('#art-stage');
const pointerMotion = matchMedia('(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)');
stage.addEventListener('pointermove', (event) => {
  if (!pointerMotion.matches) return;
  const rect = stage.getBoundingClientRect();
  const x = (event.clientX - rect.left) / rect.width - 0.5;
  const y = (event.clientY - rect.top) / rect.height - 0.5;
  stage.style.setProperty('--tilt', (x * 4).toFixed(1) + 'deg');
  stage.style.setProperty('--lift', (y * 10).toFixed(1) + 'px');
});
stage.addEventListener('pointerleave', () => {
  stage.style.removeProperty('--tilt');
  stage.style.removeProperty('--lift');
});
