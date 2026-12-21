import { offers, partnerLink, partnerPanel } from './offers.js'
import { showcase } from './showcase.js'
import { menu } from './menu.js'
import { campaigns } from './campaigns.js'
import { icon, brand, play, cta, phone } from './brand.js'
import { portfolio, steps, directory, faq, film } from './sections.js'
import { journey } from './journey.js'
import { objections } from './doubts.js'
import { rival } from './rival.js'
import { landing, moment } from './landing.js'

function header(campaign) {
  return `<a class="skip" href="#conteudo">Pular para o conteúdo</a>
    <header class="header" id="topo">
      <div class="wrap header-row">
        <a href="/" class="identity" aria-label="Codem, início">${brand}</a>
        <nav aria-label="Principal" id="nav">
          <a href="#projetos">Projetos</a>
          <details class="dropdown">
            <summary>Seu ramo ${icon('chevron')}</summary>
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
          <a href="#como-funciona">Como funciona</a>
          <a href="#planos">Planos</a>
          <a href="#duvidas">Dúvidas</a>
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
    ${rival()}
    <div class="wrap intro">
      <h1 id="titulo"><span>Você acha que</span> <span>não precisa</span> <span>de um site<i class="typing"><b>.</b><b>.</b><b>.</b></i></span></h1>
      <p class="sting">Seu cliente procurou hoje. <b>E&nbsp;achou o concorrente.</b></p>
      <div class="actions">
        ${cta('Quero minha prévia grátis')}
        <button class="watch" data-film><span>${play}</span><b>Ver 5 sites em 24 segundos</b></button>
      </div>
      <p class="promise">${icon('check')}<span>Prévia grátis em até 24 horas. <strong>Só paga se aprovar.</strong></span></p>
    </div>
    <div class="wrap console">
      <a href="#a-noite" class="scrollhint" aria-label="Role para explorar"><span>${icon('down')}</span> <b>Role para explorar</b></a>
      <div class="switches">
        <button data-code aria-label="Modo código" aria-pressed="false">${icon('code')} <b>Modo código</b></button>
        <button data-sound aria-label="Ligar o som" aria-pressed="false"><span class="levels" aria-hidden="true">${'<i></i>'.repeat(7)}</span> <b>Som <span>desligado</span></b></button>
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
      <a href="#solucoes" data-tab="solucoes">${icon('planet')}Seu ramo</a>
    </div>
    ${cta('Prévia grátis')}
  </nav>`
}

// Na página inicial, o fim volta ao horário da história da Júlia.
function footer(campaign) {
  const last = campaign
    ? '<h2>Sua marca.<br>Na tela do cliente<i>.</i></h2>'
    : `<h2>Hoje, às 23h47, alguém vai procurar o que você vende<i>.</i></h2>
        <p>Quem vai aparecer?</p>`
  return `<footer class="end ${campaign ? '' : 'end-night'}">
    ${campaign ? '' : '<img src="/art/noite.webp" alt="" class="end-city" width="1672" height="941" loading="lazy">'}
    <div class="wrap">
      <div class="closing">
        ${last}
        ${cta('Quero minha prévia grátis')}
      </div>
      ${campaign ? '' : `<button class="replay" data-replay>${play} Rever abertura</button>`}
      <div class="colophon">
        <a href="/" class="identity" aria-label="Codem, início">${brand}</a>
        <a class="number" href="https://wa.me/${phone}" target="_blank" rel="noopener noreferrer">WhatsApp &nbsp; ${phone.replace(/^55(\d{2})(\d{5})(\d{4})$/, '($1) $2-$3')} ${icon('up')}</a>
        <a href="/restaurantes/#cardapio">Cardápio 3D</a>
        ${partnerLink}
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
    : 'Codem | Sites sob medida para o seu negócio'
  const description = campaign
    ? campaign.lead + ' Prévia grátis em até 24 horas.'
    : 'A Codem cria sites sob medida para o seu negócio. Receba uma prévia grátis em até 24 horas pelo WhatsApp e só pague se aprovar.'
  // No link compartilhado, a página inicial abre com a mesma provocação do título.
  const shared = campaign
    ? [title, description]
    : [
        'Você acha que não precisa de um site...',
        'Seu cliente procurou hoje. E achou o concorrente. Veja uma prévia grátis do seu site em até 24 horas.',
      ]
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
    <meta property="og:title" content="${shared[0]}">
    <meta property="og:description" content="${shared[1]}">
    ${url ? `<link rel="canonical" href="${url}"><meta property="og:url" content="${url}">` : ''}
    <meta property="og:image" content="${cover}">
    <meta property="og:image:type" content="image/jpeg">
    <meta property="og:image:width" content="1200">
    <meta property="og:image:height" content="630">
    <meta property="og:image:alt" content="${shared[0]}">
    <meta name="twitter:image" content="${cover}">
    <meta name="twitter:card" content="summary_large_image">
    <link rel="preload" as="image" fetchpriority="high" href="/art/${campaign?.slug || 'astronauta-luz'}.webp">`
  const body = `${campaign ? '' : '<dialog id="prelude" aria-label="Abertura da Codem"></dialog>'}${header(campaign)}
    <main id="conteudo" data-campaign="${campaign?.slug || ''}" data-label="${campaign?.label || ''}">
      ${campaign ? landing(campaign) + (campaign.slug === 'restaurantes' ? menu() : showcase(campaign)) + moment(campaign) : hero() + journey(campaigns) + objections()}
      ${portfolio(campaign)}
      ${directory(campaigns, campaign)}
      ${steps()}
      ${offers()}
      ${faq(campaign)}
    </main>
    ${footer(campaign)}
    ${dock()}
    ${partnerPanel()}
    ${film()}`
  return template.replace('<!--codem-head-->', () => head).replace('<!--codem-body-->', () => body)
}
