import { offers, partnerLink, partnerPanel } from './offers.js'
import { showcase } from './showcase.js'
import { menu } from './menu.js'
import { campaigns } from './campaigns.js'
import { icon, brand, tag, play, cta, phone } from './brand.js'
import { portfolio, steps, directory, faq, film } from './sections.js'
import { journey } from './journey.js'
import { landing, moment } from './landing.js'

function header(campaign) {
  return `<a class="skip" href="#conteudo">Pular para o conteúdo</a>
    <header class="header" id="topo">
      <div class="wrap header-row">
        <a href="/" class="identity" aria-label="Codem, início">${brand}</a>
        <nav aria-label="Principal" id="nav">
          <a href="#projetos">Projetos</a>
          <details class="dropdown">
            <summary>Soluções ${icon('chevron')}</summary>
            <div class="dropdown-menu">${campaigns
              .map(
                (c) =>
                  `<a href="/${c.slug}/" ${c === campaign ? 'aria-current="page"' : ''}>
                <img alt="" width="34" height="34" src="/art/${c.slug}.webp" loading="lazy">${c.label}${icon('up')}
              </a>`,
              )
              .join('')}
            </div>
          </details>
          ${campaign ? '' : '<a class="nav-brasa" href="/restaurantes/#cardapio">Cardápio 3D</a>'}
          <a href="#como-funciona">Como funciona</a>
          <a href="#planos">Planos</a>
          <a href="#duvidas">Dúvidas</a>
          ${partnerLink}
          <a class="mobile-chat" href="https://wa.me/${phone}" target="_blank" rel="noopener noreferrer">Falar no WhatsApp ${icon('up')}</a>
        </nav>
        <a class="contact" href="https://wa.me/${phone}?text=Oi%2C%20Codem!%20Quero%20conversar%20sobre%20um%20site." target="_blank" rel="noopener noreferrer">Fale com a gente ${icon('up')}</a>
        <button type="button" id="menu" aria-label="Abrir menu" aria-expanded="false" aria-controls="nav"><span></span><span></span></button>
      </div>
    </header>`
}

function hero() {
  return `<section class="hero" aria-labelledby="titulo">
    <div class="space" aria-hidden="true">
      <div class="ground"></div>
      <canvas class="stars"></canvas>
      <div class="explorer">
        <div class="suit">
          <img width="1254" height="1254" class="astronaut" src="/art/astronauta-luz.webp" fetchpriority="high" alt="">
          <canvas class="ascii"></canvas>
        </div>
      </div>
      <canvas class="orbit-front"></canvas>
    </div>
    <div class="wrap intro">
      ${tag('Sites por assinatura')}
      <h1 id="titulo"><span>Seu site em</span> <span>outra órbita<i>.</i></span></h1>
      <div class="mobile-pitch">
        <p>Seu site a partir de R$ 90 por mês.</p>
        <span>Sem entrada. Prévia grátis em até 24 horas.</span>
      </div>
      <p class="lead">Sites sob medida por assinatura, a partir de <strong>R$ 90 por mês</strong>, sem entrada. <br>Veja a prévia grátis em até <strong>24 horas.</strong></p>
      <div class="actions">
        ${cta()}
        <button class="watch" data-film><span>${play}</span><b>Ver showreel</b><em>Ver filme</em> <small>00:24</small></button>
      </div>
    </div>
    <div class="wrap console">
      <a href="#a-noite" class="scrollhint" aria-label="Role para explorar"><span>${icon('down')}</span> <b>Role para explorar</b></a>
      <div class="switches">
        <button data-code aria-label="Modo código" aria-pressed="false">${icon('code')} <b>Modo código</b></button>
        <button data-sound aria-label="Som off" aria-pressed="false"><span class="levels" aria-hidden="true">${'<i></i>'.repeat(7)}</span> <b>Som <span>off</span></b></button>
      </div>
    </div>
    <audio preload="none" loop src="/media/orbita.m4a"></audio>
  </section>`
}

function dock() {
  return `<nav class="dock" aria-label="Atalhos">
    <div class="stations">
      <a href="#topo" data-tab="inicio">${icon('house')}Início</a>
      <a href="#projetos" data-tab="projetos">${icon('cards')}Projetos</a>
      <a href="#planos" data-tab="planos">${icon('tag')}Planos</a>
      <a href="#solucoes" data-tab="solucoes">${icon('planet')}Soluções</a>
    </div>
    ${cta('Pedir prévia')}
  </nav>`
}

function footer(campaign) {
  return `<footer class="end">
    <div class="wrap">
      <div class="closing">
        ${tag('A partir de R$ 90 por mês')}
        <h2>Sua marca.<br>Na tela do cliente<i>.</i></h2>
        ${cta('Quero ver meu site')}
      </div>
      ${campaign ? '' : `<button class="replay" data-replay>${play} Rever abertura</button>`}
      <div class="colophon">
        <a href="/" class="identity" aria-label="Codem, início">${brand}</a>
        <a class="number" href="https://wa.me/${phone}" target="_blank" rel="noopener noreferrer">WhatsApp &nbsp; ${phone.replace(/^55(\d{2})(\d{5})(\d{4})$/, '($1) $2-$3')} ${icon('up')}</a>
        <small>© ${new Date().getFullYear()} Codem</small>
        <a class="return" href="#topo" aria-label="Voltar ao topo">${icon('down')}</a>
      </div>
    </div>
  </footer>`
}

export function render(template, campaign, origin = '') {
  const url = origin && origin + (campaign ? '/' + campaign.slug + '/' : '/')
  const cover = origin + '/art/social/' + (campaign?.slug || 'codem') + '.jpg'

  const title = campaign
    ? `Sites para ${campaign.label} | Codem`
    : 'Codem • Sites sob medida a partir de R$ 90 por mês'
  const description = campaign
    ? campaign.lead + ' Sites a partir de R$ 90 por mês, sem entrada, com prévia grátis em até 24 horas.'
    : 'A Codem cria sites sob medida para o seu negócio por assinatura, a partir de R$ 90 por mês, sem entrada. Receba uma prévia grátis em até 24 horas e só pague se aprovar.'
  const firstPaint = campaign
    ? ''
    : `<script>
    try {
      if (!location.hash && !matchMedia('(prefers-reduced-motion: reduce)').matches && sessionStorage.getItem('codem:abertura:1') !== '1') {
        document.documentElement.setAttribute('data-prelude','')
        setTimeout(function(){document.documentElement.removeAttribute('data-prelude')}, 4000)
      }
    } catch {}
  </script>`
  const head = `${firstPaint}<title>${title}</title>
    <meta name="description" content="${description}">
    <meta property="og:type" content="website">
    <meta property="og:locale" content="pt_BR">
    <meta property="og:site_name" content="Codem">
    <meta property="og:title" content="${title}">
    <meta property="og:description" content="${description}">
    ${url ? `<link rel="canonical" href="${url}"><meta property="og:url" content="${url}">` : ''}
    <meta property="og:image" content="${cover}">
    <meta property="og:image:type" content="image/jpeg">
    <meta property="og:image:width" content="1200">
    <meta property="og:image:height" content="630">
    <meta property="og:image:alt" content="${title}">
    <meta name="twitter:image" content="${cover}">
    <meta name="twitter:card" content="summary_large_image">
    <link rel="preload" as="image" fetchpriority="high" href="/art/${campaign?.slug || 'astronauta-luz'}.webp">`
  const body = `${campaign ? '' : '<dialog id="prelude" aria-label="Abertura da Codem"></dialog>'}${header(campaign)}
    <main id="conteudo" data-campaign="${campaign?.slug || ''}" data-label="${campaign?.label || ''}">
      ${campaign ? landing(campaign) + (campaign.slug === 'restaurantes' ? menu() : showcase(campaign)) + moment(campaign) : hero() + journey(campaigns)}
      ${portfolio(campaign)}
      ${offers()}
      ${steps()}
      ${directory(campaigns, campaign)}
      ${faq(campaign)}
    </main>
    ${footer(campaign)}
    ${dock()}
    ${partnerPanel()}
    ${film()}`
  return template.replace('<!--codem-head-->', () => head).replace('<!--codem-body-->', () => body)
}
