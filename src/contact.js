import markup from './contact.html?raw';
import './styles/contact.css';

export function initContact() {
  const section = document.getElementById('contato');
  if (!section || section.querySelector('.codem-enquiry')) return;

  section.innerHTML = markup;
  section.setAttribute('aria-labelledby', 'enquiry-title');
  const form = section.querySelector('form');
  const business = form.elements.namedItem('business');

  business.addEventListener('input', () => business.setCustomValidity(''));
  form.addEventListener('submit', (event) => {
    event.preventDefault();
    const name = business.value.trim();
    if (!name) {
      business.setCustomValidity('Digite o nome do seu negócio.');
      business.reportValidity();
      return;
    }
    const project = new FormData(form).get('project');
    const destination = new URL(form.action);
    destination.searchParams.set('text', [
      'Oi, Guilherme! Quero uma prévia gratuita para o meu negócio.',
      '',
      `Nome do negócio: ${name}`,
      `Projeto: ${project}`,
    ].join('\n'));
    window.location.assign(destination.href);
  });
}
