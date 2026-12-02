import './styles/portfolio.css';

const projects = [
  {
    id: 'echofi',
    name: 'Echofi',
    category: 'Música e tecnologia',
    description: 'Uma página para descobrir uma plataforma de áudio. O vermelho intenso e o contraste das telas trazem a experiência de ouvir para dentro do site.',
    url: 'https://echofi-bp.webflow.io/',
  },
  {
    id: 'mitte',
    name: 'Mitte',
    category: 'Bar e eventos',
    description: 'A atmosfera da pista abre a página. Quem chega pode explorar o espaço e encontrar o caminho para reservar antes de sair de casa.',
    url: 'https://mittebar.vercel.app/',
  },
  {
    id: 'bolsa',
    name: 'Bolsa & Verso',
    category: 'Moda e acessórios',
    description: 'Uma vitrine em que textura, cor e acabamento ficam em primeiro plano. As peças dividem espaço em uma grade que convida a comparar e escolher.',
    url: 'https://bolsaeverso.lovable.app/',
  },
  {
    id: 'burger',
    name: 'Hamburgueria do Gui',
    category: 'Gastronomia',
    description: 'Da primeira foto ao cardápio, a página encurta o caminho até o pedido. As categorias ajudam a decidir o que comer pelo celular.',
    url: 'https://testeburguerking.lovable.app/',
  },
];

export function initPortfolio() {
  const root = document.querySelector('#portfolio-stage');
  if (!root || root.querySelector('.pf-console')) return;

  root.innerHTML = `
    <div class="pf-console">
      <div class="pf-index" role="tablist" aria-label="Escolher projeto">
        ${projects.map((project, index) => `
          <button type="button" class="pf-tab" id="pf-tab-${project.id}" role="tab"
            aria-controls="pf-panel" aria-selected="${index === 0}" tabindex="${index === 0 ? 0 : -1}">
            <span class="pf-swatch pf-swatch--${project.id}"><img src="/img/hero/${project.id}.webp" alt="" loading="lazy"></span>
            <span class="pf-tab-copy"><small>${project.category}</small><strong>${project.name}</strong></span>
            <span class="pf-pointer" aria-hidden="true"></span>
          </button>`).join('')}
      </div>
      <div class="pf-panel" id="pf-panel" role="tabpanel" aria-labelledby="pf-tab-echofi">
        <div class="pf-screen">
          <div class="pf-toolbar">
            <div class="pf-modes" role="group" aria-label="Formato da demonstração">
              <button type="button" data-view="d" aria-pressed="true">Desktop</button>
              <button type="button" data-view="m" aria-pressed="false">Celular</button>
            </div>
            <button type="button" class="pf-play" aria-label="Reproduzir demonstração" title="Reproduzir demonstração">
              <span aria-hidden="true"></span>
            </button>
          </div>
          <div class="pf-plane"><div class="pf-device">
            <video muted loop playsinline preload="none" aria-label="Demonstração visual do site"></video>
          </div></div>
        </div>
        <div class="pf-caption">
          <p></p>
          <a class="pf-visit" target="_blank" rel="noopener noreferrer">Abrir site <span aria-hidden="true"></span></a>
        </div>
      </div>
    </div>`;

  const panel = root.querySelector('.pf-panel');
  const video = panel.querySelector('video');
  const device = panel.querySelector('.pf-device');
  const play = panel.querySelector('.pf-play');
  const visit = panel.querySelector('.pf-visit');
  const description = panel.querySelector('.pf-caption p');
  const tabs = [...root.querySelectorAll('.pf-tab')];
  const modes = [...root.querySelectorAll('[data-view]')];
  const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)');
  const narrow = matchMedia('(max-width: 660px)');
  let selected = 0;
  let view = narrow.matches ? 'm' : 'd';
  let inView = false;
  let allowMotion = !reducedMotion.matches;
  let clip = '';

  function syncPlayback() {
    if (!allowMotion || !inView || document.hidden) {
      video.pause();
      return;
    }
    if (video.getAttribute('src') !== clip) {
      video.src = clip;
    }
    video.play().catch(() => {
      // A browser may require a gesture before starting an inline preview.
    });
  }

  function syncControl() {
    const playing = !video.paused;
    const label = playing ? 'Pausar demonstração' : 'Reproduzir demonstração';
    play.dataset.playing = String(playing);
    play.setAttribute('aria-label', label);
    play.title = label;
  }

  function renderClip() {
    const project = projects[selected];
    video.pause();
    video.removeAttribute('src');
    video.poster = `/videos/${project.id}-${view}.webp`;
    video.setAttribute('aria-label', `Demonstração do site ${project.name} em ${view === 'm' ? 'celular' : 'desktop'}`);
    clip = `/videos/${project.id}-${view}.${video.canPlayType('video/webm') ? 'webm' : 'mp4'}`;
    video.load();
    panel.dataset.project = project.id;
    panel.dataset.view = view;
    modes.forEach(button => button.setAttribute('aria-pressed', String(button.dataset.view === view)));
    if (!reducedMotion.matches && device.animate) {
      device.animate([{ opacity: 0.35, translate: '0 8px' }, { opacity: 1, translate: '0 0' }], { duration: 320, easing: 'ease-out' });
    }
    syncPlayback();
  }

  function select(index) {
    selected = index;
    const project = projects[index];
    tabs.forEach((button, tabIndex) => {
      const active = index === tabIndex;
      button.setAttribute('aria-selected', String(active));
      button.tabIndex = active ? 0 : -1;
    });
    panel.setAttribute('aria-labelledby', tabs[index].id);
    description.textContent = project.description;
    visit.href = project.url;
    visit.setAttribute('aria-label', `Abrir o site de ${project.name} em nova aba`);
    renderClip();
  }

  tabs.forEach((button, index) => {
    button.addEventListener('click', () => select(index));
    button.addEventListener('keydown', event => {
      const offsets = { ArrowLeft: -1, ArrowRight: 1, ArrowUp: -1, ArrowDown: 1 };
      let next;
      if (event.key in offsets) next = (index + offsets[event.key] + tabs.length) % tabs.length;
      else if (event.key === 'Home') next = 0;
      else if (event.key === 'End') next = tabs.length - 1;
      else return;
      event.preventDefault();
      tabs[next].focus();
      select(next);
    });
  });

  modes.forEach(button => button.addEventListener('click', () => {
    if (view === button.dataset.view) return;
    view = button.dataset.view;
    renderClip();
  }));
  play.addEventListener('click', () => {
    allowMotion = video.paused;
    syncPlayback();
  });
  video.addEventListener('play', syncControl);
  video.addEventListener('pause', syncControl);
  document.addEventListener('visibilitychange', syncPlayback);
  reducedMotion.addEventListener('change', () => {
    allowMotion = !reducedMotion.matches;
    syncPlayback();
  });

  select(0);
  if ('IntersectionObserver' in window) {
    const observer = new IntersectionObserver(([entry]) => {
      inView = entry.isIntersecting;
      syncPlayback();
    }, { threshold: 0.15 });
    observer.observe(panel.querySelector('.pf-screen'));
  } else {
    inView = true;
    syncPlayback();
  }
}
