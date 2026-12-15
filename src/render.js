import { offers, partnerLink, partnerPanel, plans, purchase } from './offers.js'
import { campaigns } from './campaigns.js'
import { icon, brand, cta, phone } from './brand.js'

const label = (text) => `<p class="label"><i aria-hidden="true"></i>${text}</p>`
const strip = (html) => html.replace(/<[^>]+>/g, '')
const fill = (c, option) => c.result.replace('{opcao}', option.toLowerCase())

// Quebra um título em palavras para a entrada escalonada, mantendo o <em>.
function words(html) {
  let n = 0
  return html.replace(/(<\/?em>)|([^\s<]+)/g, (match, tagName, word) => {
    if (tagName) return tagName
    return `<span class="w"><span style="--i:${n++}">${word}</span></span>`
  })
}

// A tela de celular com o site conceito de cada segmento.
function screen(c) {
  return `<div class="screen" style="--tone:${c.color}">
    <div class="screen-bar"><b>${c.brand}</b><span>${c.kind}</span>${icon('menu')}</div>
    <div class="screen-cover"><img src="/art/${c.slug}.webp" width="587" height="887" alt="" loading="lazy" decoding="async"></div>
    <div class="screen-body">
      <small>${c.features[0]}</small>
      <strong>${c.product}</strong>
      <span>${c.caption}</span>
      <em class="screen-cta">${icon('whatsapp')} Chamar no WhatsApp</em>
    </div>
  </div>`
}

const device = (c) => `<div class="phone"><div class="phone-notch"></div>${screen(c)}</div>`

function header(campaign) {
  return `<a class="skip" href="#conteudo">Pular para o conteúdo</a>
    <header class="top" id="topo">
      <div class="wrap top-row">
        <a href="/" class="identity" aria-label="Codem, início">${brand}</a>
        <nav aria-label="Principal" id="nav">
          <a href="#conceitos">Conceitos</a>
          <a href="#planos">Planos</a>
          <a href="#como-funciona">Como funciona</a>
          <details class="drop">
            <summary>Segmentos ${icon('chevron')}</summary>
            <div class="drop-menu">${campaigns
              .map(
                (c) =>
                  `<a href="/${c.slug}/"${c === campaign ? ' aria-current="page"' : ''}><img alt="" width="40" height="40" src="/art/${c.slug}.webp" loading="lazy">${c.label}</a>`,
              )
              .join('')}</div>
          </details>
          <a href="#duvidas">Dúvidas</a>
          <a class="nav-wa" href="https://wa.me/${phone}" target="_blank" rel="noopener noreferrer">${icon('whatsapp')} (11) 93765-4207</a>
        </nav>
        <a class="top-cta" href="https://wa.me/${phone}?text=Quero%20minha%20pr%C3%A9via%20gr%C3%A1tis" data-brief>Prévia grátis ${icon('up')}</a>
        <button type="button" id="menu" aria-label="Abrir menu" aria-expanded="false" aria-controls="nav"><span></span><span></span></button>
      </div>
    </header>`
}

function badge() {
  return `<div class="badge" aria-hidden="true">
    <svg viewBox="0 0 200 200"><defs><path id="badge-path" d="M100 100m-80 0a80 80 0 1 1 160 0a80 80 0 1 1-160 0"/></defs>
      <text><textPath href="#badge-path" textLength="496" lengthAdjust="spacingAndGlyphs">SEM ENTRADA • PRÉVIA GRÁTIS • SEM ENTRADA • PRÉVIA GRÁTIS • </textPath></text></svg>
    <span><small>R$</small>90<em>por mês</em></span>
  </div>`
}

const proof = (items) => `<ul class="hero-proof">${items.map((t) => `<li>${icon('check')}${t}</li>`).join('')}</ul>`

function homeHero() {
  return `<section class="hero dark" aria-labelledby="titulo">
    <div class="hero-glow" aria-hidden="true"></div>
    <div class="hero-grid" aria-hidden="true"></div>
    <div class="wrap hero-inner">
      <div class="hero-copy">
        ${label('Sites para negócios locais · ABC e São Paulo')}
        <h1 id="titulo">${words('Seu site no ar por <em>R$&nbsp;90</em> ao mês.')}</h1>
        <p class="hero-lead">A Codem cria, publica e cuida do site do seu negócio. <strong>Sem entrada.</strong> Você vê a prévia grátis em até 24 horas e só paga se aprovar.</p>
        <div class="hero-actions">
          ${cta('Quero minha prévia grátis')}
          <a class="ghost" href="#planos">Ver planos ${icon('down')}</a>
        </div>
        ${proof(['Sem taxa de criação', 'Domínio e hospedagem inclusos', 'Pronto para o Google'])}
      </div>
      <div class="ring-stage" aria-hidden="true">
        <div class="ring" style="--n:${campaigns.length}">
          ${campaigns.map((c, i) => `<div class="ring-item" style="--i:${i}">${device(c)}</div>`).join('')}
        </div>
        ${badge()}
      </div>
    </div>
    <p class="hero-note wrap">Telas de sites conceito, com marcas fictícias.</p>
  </section>`
}

function pageHero(c) {
  return `<section class="hero hero-page dark" aria-labelledby="titulo" style="--tone:${c.color}">
    <div class="hero-glow" aria-hidden="true"></div>
    <div class="hero-grid" aria-hidden="true"></div>
    <div class="wrap hero-inner">
      <div class="hero-copy">
        ${label('Sites para ' + c.label.toLowerCase())}
        <h1 id="titulo">${words(c.headline)}</h1>
        <p class="hero-lead">${c.lead}</p>
        <div class="hero-actions">
          ${cta('Quero a prévia do meu site')}
          <a class="ghost" href="#demo">Testar o conceito ${icon('down')}</a>
        </div>
        ${proof(['A partir de R$ 90 por mês', 'Sem entrada', 'Prévia grátis em 24 h'])}
      </div>
      <div class="page-art" aria-hidden="true">
        <div class="page-photo"><img src="/art/${c.slug}.webp" width="587" height="887" alt="" fetchpriority="high"></div>
        <div class="page-phone">${device(c)}</div>
        ${badge()}
      </div>
    </div>
    <p class="hero-note wrap">Na tela, o ${c.brand}: um site conceito com marca fictícia.</p>
  </section>`
}

function marquee(items, tone = '') {
  const row = items.map((item) => `<span>${item}</span><i>✦</i>`).join('')
  return `<div class="marquee ${tone}" aria-hidden="true"><div class="marquee-track">${row}${row}</div></div>`
}

// Antes e depois, preso na tela enquanto a pessoa rola.
function story(c) {
  return `<section class="story dark" id="antes-depois" aria-labelledby="story-title" style="--tone:${c.color}">
    <div class="story-pin">
      <div class="wrap story-grid">
        <div class="story-copy">
          ${label('Antes e depois')}
          <h2 id="story-title">O cliente pergunta.<br><em>O site responde.</em></h2>
          <ol class="story-steps">
            <li><b>01</b><p><strong>Sem site, toda venda começa com uma pergunta.</strong> Preço, horário, endereço. Quem demora a responder perde o cliente para o concorrente.</p></li>
            <li><b>02</b><p><strong>Com site, a resposta já está lá.</strong> Fotos, preços e detalhes no link da bio, no Google e no grupo da família.</p></li>
            <li><b>03</b><p><strong>E o pedido chega pronto.</strong> O cliente escolhe tudo no site e você recebe a mensagem completa no WhatsApp.</p></li>
          </ol>
          <div class="story-meter" aria-hidden="true"><i></i></div>
        </div>
        <div class="story-stage" aria-hidden="true">
          <div class="phone story-phone">
            <div class="phone-notch"></div>
            <div class="chat">
              <div class="chat-bar"><b>${c.brand}</b><span>Mensagens</span></div>
              ${[...c.asks, 'Oi??', 'Alguém aí?'].map((ask, i) => `<p class="bubble" style="--i:${i}">${ask}</p>`).join('')}
              <p class="chat-unread">+23 mensagens sem resposta</p>
            </div>
            ${screen(c)}
          </div>
          <div class="ping story-ping">
            <span class="ping-app">${icon('whatsapp')} WhatsApp · agora</span>
            <p>${fill(c, c.options[0])}</p>
          </div>
          ${c.asks.map((ask, i) => `<span class="float-ask" style="--i:${i}">${ask}</span>`).join('')}
        </div>
      </div>
    </div>
  </section>`
}

function concepts(current) {
  const list = current ? [current, ...campaigns.filter((c) => c !== current)] : campaigns
  return `<section class="concepts dark" id="conceitos" aria-labelledby="concepts-title">
    <div class="concepts-pin">
      <div class="wrap concepts-head">
        ${label('Conceitos Codem')}
        <h2 id="concepts-title">Dez negócios. <em>Dez sites.</em></h2>
        <p>Projetos conceito com marcas inventadas, feitos para mostrar o estilo e os recursos de um site da Codem. Nenhum deles é cliente.</p>
      </div>
      <div class="concepts-viewport">
        <div class="concepts-track">
          ${list
            .map(
              (c, i) => `<article class="concept" style="--tone:${c.color}" aria-labelledby="concept-${c.slug}">
              <div class="concept-art">
                <img class="concept-photo" src="/art/${c.slug}.webp" width="587" height="887" alt="" loading="lazy" decoding="async">
                ${device(c)}
              </div>
              <div class="concept-info">
                <p class="concept-tag">Conceito ${String(i + 1).padStart(2, '0')} · marca fictícia</p>
                <h3 id="concept-${c.slug}">${c.brand}</h3>
                <p class="concept-kind">${c.kind}</p>
                <ul>${c.features.map((f) => `<li>${icon('check')}${f}</li>`).join('')}</ul>
                <a href="/${c.slug}/" class="concept-link">Sites para ${c.label.toLowerCase()} ${icon('up')}</a>
              </div>
            </article>`,
            )
            .join('')}
        </div>
      </div>
      <div class="wrap concepts-foot" aria-hidden="true"><span class="concepts-bar"><i></i></span><span>Role para ver os dez</span></div>
    </div>
  </section>`
}

function included() {
  return `<section class="included" id="incluso" aria-labelledby="included-title">
    <div class="wrap">
      <div class="section-head" data-reveal>
        ${label('Incluso no plano de R$ 90')}
        <h2 id="included-title">Tudo que um site precisa.<br><em>Num valor só.</em></h2>
      </div>
      <div class="bento">
        <article class="tile tile-domain" data-reveal>
          <div class="mini-browser" aria-hidden="true">
            <span class="dots"><i></i><i></i><i></i></span>
            <span class="url">${icon('lock')}<span class="typed">seunegocio.com.br</span></span>
          </div>
          <h3>Endereço próprio</h3>
          <p>Domínio .com.br, hospedagem e cadeado de segurança. Tudo no seu nome, tudo incluso.</p>
        </article>
        <article class="tile tile-wa" data-reveal>
          <div class="wa-button" aria-hidden="true">${icon('whatsapp')}<span>Chamar no WhatsApp</span></div>
          <h3>Direto no WhatsApp</h3>
          <p>Cada botão leva o cliente para a sua conversa, com a mensagem já escrita.</p>
        </article>
        <article class="tile tile-google" data-reveal>
          <div class="serp" aria-hidden="true">
            <span class="serp-q">${icon('search')} perto de mim</span>
            <span class="serp-row serp-you"><b>Seu negócio</b><small>seunegocio.com.br</small></span>
            <span class="serp-row"><b></b><small></small></span>
            <span class="serp-row"><b></b><small></small></span>
          </div>
          <h3>Pronto para o Google</h3>
          <p>Títulos, descrições e velocidade pensados para quem procura o que você vende.</p>
        </article>
        <article class="tile tile-mobile" data-reveal>
          <div class="mini-phone" aria-hidden="true"><i></i><i></i><i></i><i></i></div>
          <h3>Feito para o celular</h3>
          <p>É no celular que o seu cliente vai abrir. O site nasce pensado para essa tela.</p>
        </article>
        <article class="tile tile-update" data-reveal>
          <div class="mini-chat" aria-hidden="true">
            <p class="me">Mudou o preço do combo para R$ 42</p>
            <p class="you">${icon('check')} Atualizado no site</p>
          </div>
          <h3>Ajuste todo mês</h3>
          <p>Mudou preço, foto ou horário? Manda no WhatsApp que a gente atualiza.</p>
        </article>
        <article class="tile tile-live" data-reveal>
          <svg class="pulse" viewBox="0 0 300 60" aria-hidden="true"><path d="M0 30h90l12-22 16 44 14-30 10 8h158"/></svg>
          <h3>No ar o tempo todo</h3>
          <p>A gente cuida da parte técnica. Você cuida do negócio.</p>
        </article>
      </div>
    </div>
  </section>`
}

function steps() {
  return `<section class="steps dark" id="como-funciona" aria-labelledby="steps-title">
    <div class="wrap">
      <div class="section-head" data-reveal>
        ${label('Como funciona')}
        <h2 id="steps-title">Da conversa ao site no ar.<br><em>O primeiro passo é grátis.</em></h2>
      </div>
      <ol class="step-list">
        <li data-reveal><b>01</b><div><h3>Mande um oi</h3><p>Conte o nome do negócio, o que você vende e, se tiver, o Instagram. Vale até áudio.</p></div></li>
        <li data-reveal><b>02</b><div><h3>Veja a prévia em até 24 horas</h3><p>Você recebe no WhatsApp uma prévia do seu site, com a sua marca. Abre no celular, testa e pede mudanças.</p></div><span class="clock" aria-hidden="true"><svg viewBox="0 0 120 120"><circle cx="60" cy="60" r="52"/><circle class="clock-fill" cx="60" cy="60" r="52"/></svg><strong>24h</strong></span></li>
        <li data-reveal><b>03</b><div><h3>Escolha: assinar ou comprar</h3><p>Gostou? Assine por R$ ${plans[0].price} ao mês, sem entrada, ou compre o site a partir de R$ ${purchase.price}. A gente coloca no ar.</p></div></li>
      </ol>
      <div class="steps-cta" data-reveal>${cta('Pedir minha prévia grátis')}<span>Sem compromisso. Se não gostar, não paga nada.</span></div>
    </div>
  </section>`
}

function demo(c) {
  return `<section class="demo" id="demo" aria-labelledby="demo-title" style="--tone:${c.color}">
    <div class="wrap demo-grid">
      <div class="demo-copy" data-reveal>
        ${label('Teste como cliente')}
        <h2 id="demo-title">Faça um pedido no <em>${c.brand}.</em></h2>
        <p>O ${c.brand} é uma marca inventada para mostrar como funciona um site para ${c.label.toLowerCase()}. Escolha uma opção e veja a mensagem que chegaria no WhatsApp do negócio.</p>
        <fieldset class="demo-options">
          <legend>${c.question}</legend>
          ${c.options
            .map(
              (o, i) =>
                `<label><input type="radio" name="demo-option" value="${o}"${i ? '' : ' checked'}><span>${o}</span></label>`,
            )
            .join('')}
        </fieldset>
      </div>
      <div class="demo-stage" data-reveal>
        ${device(c)}
        <div class="ping demo-ping" aria-live="polite" data-template="${c.result}">
          <span class="ping-app">${icon('whatsapp')} WhatsApp · agora</span>
          <p>${fill(c, c.options[0])}</p>
        </div>
        <p class="demo-note">Simulação. Nenhuma mensagem é enviada.</p>
      </div>
    </div>
  </section>`
}

function benefits(c) {
  const photos =
    c.slug === 'restaurantes'
      ? ['/art/pizza.webp', '/art/menu/brasa.webp']
      : [`/art/detalhes/${c.slug}-1.webp`, `/art/detalhes/${c.slug}-2.webp`]
  return `<section class="benefits" id="beneficios" aria-labelledby="benefits-title">
    <div class="wrap">
      <div class="section-head" data-reveal>
        ${label('Feito para ' + c.label.toLowerCase())}
        <h2 id="benefits-title">As perguntas do direct.<br><em>Respondidas no site.</em></h2>
      </div>
      <div class="benefit-grid">
        <div class="benefit-photos" data-reveal aria-hidden="true">
          ${photos.map((src) => `<img src="${src}" alt="" loading="lazy" decoding="async">`).join('')}
        </div>
        <ol class="benefit-list">
          ${c.benefits
            .map(
              ([title, text], i) =>
                `<li data-reveal><span class="benefit-ask">“${c.asks[i]}”</span><h3>${title}</h3><p>${text}</p></li>`,
            )
            .join('')}
        </ol>
      </div>
    </div>
  </section>`
}

function segments(current) {
  return `<section class="segments" id="segmentos" aria-labelledby="segments-title">
    <div class="wrap">
      <div class="segments-head" data-reveal>
        <div>
          ${label('Segmentos')}
          <h2 id="segments-title">Qual é o seu <em>negócio?</em></h2>
        </div>
        <form class="finder" role="search" aria-label="Encontrar o seu segmento">
          ${icon('search')}
          <input type="search" id="finder" placeholder="Ex.: pizzaria, barbearia, dentista" aria-label="Ramo do negócio" autocomplete="off">
          <a class="finder-go" href="/" hidden>Ver ${icon('up')}</a>
        </form>
      </div>
      <div class="segment-grid">
        ${campaigns
          .map(
            (c) => `<a class="segment${c === current ? ' current' : ''}" href="/${c.slug}/" data-slug="${c.slug}" style="--tone:${c.color}">
            <img src="/art/${c.slug}.webp" width="587" height="887" alt="" loading="lazy" decoding="async">
            <span class="segment-name">${c.label}</span>
            <span class="segment-line">${strip(c.headline)}</span>
            ${icon('up')}
          </a>`,
          )
          .join('')}
      </div>
    </div>
  </section>`
}

export const generalFaq = [
  [
    'Quanto custa um site da Codem?',
    `Você escolhe: assinar a partir de R$ ${plans[0].price} por mês, sem entrada e sem taxa de criação, ou comprar o site a partir de R$ ${purchase.price}. Precisa de mais páginas ou de um sistema? Os planos Profissional (R$ ${plans[1].price}) e Completo (R$ ${plans[2].price}) cobrem isso.`,
  ],
  [
    'O que é a prévia grátis?',
    'É uma primeira versão do seu site, feita com a sua marca, que você recebe no WhatsApp em até 24 horas. Você abre no celular, testa e só decide depois.',
  ],
  ['E se eu não gostar da prévia?', 'Não paga nada. A prévia é grátis e não te obriga a assinar nem a comprar.'],
  [
    'Qual a diferença entre assinar e comprar?',
    'Na compra, você paga uma vez e o site é seu. Na assinatura, você não paga a criação: o site fica no ar com domínio, hospedagem e ajustes inclusos enquanto a assinatura estiver ativa.',
  ],
  [
    'Posso mudar de plano depois?',
    'Pode. Comece no Essencial e suba de plano quando o negócio pedir. A mudança vale a partir da mensalidade seguinte.',
  ],
  [
    'Os projetos mostrados aqui são clientes da Codem?',
    'Não. São conceitos com marcas inventadas, feitos para mostrar o estilo e os recursos. O seu site é criado do zero, com a sua marca.',
  ],
  [
    'Já tenho Instagram. Por que preciso de site?',
    'O Instagram mostra. O site responde: preço, horário, endereço e pedido num link só, que aparece no Google e funciona mesmo quando você não está online.',
  ],
]

function faq(c) {
  const items = c ? [c.faq, ...generalFaq] : generalFaq
  return `<section class="faq" id="duvidas" aria-labelledby="faq-title">
    <div class="wrap faq-grid">
      <div class="section-head" data-reveal>
        ${label('Dúvidas')}
        <h2 id="faq-title">Perguntas <em>frequentes.</em></h2>
        <a class="ghost" href="https://wa.me/${phone}" target="_blank" rel="noopener noreferrer">${icon('whatsapp')} Perguntar no WhatsApp</a>
      </div>
      <div class="faq-list">
        ${items
          .map(([q, a]) => `<details><summary>${q}<span aria-hidden="true">${icon('plus')}</span></summary><p>${a}</p></details>`)
          .join('')}
      </div>
    </div>
  </section>`
}

function finale() {
  return `<section class="finale dark" id="comecar" aria-labelledby="finale-title">
    ${marquee(['R$ 90 por mês', 'Sem entrada', 'Prévia grátis', 'Só paga se aprovar'], 'marquee-big')}
    <div class="wrap finale-copy" data-reveal>
      <h2 id="finale-title">Seu site pode estar<br>pronto <em>amanhã.</em></h2>
      <p>Mande um oi hoje e veja a prévia em até 24 horas. Sem custo e sem compromisso.</p>
      ${cta('Quero minha prévia grátis')}
    </div>
  </section>`
}

function footer(campaign) {
  return `<footer class="end dark">
    <div class="wrap end-grid">
      <div class="end-brand">
        <a href="/" class="identity" aria-label="Codem, início">${brand}</a>
        <p>Sites para negócios locais, por assinatura ou compra.</p>
      </div>
      <nav aria-label="Segmentos">${campaigns.map((c) => `<a href="/${c.slug}/"${c === campaign ? ' aria-current="page"' : ''}>${c.label}</a>`).join('')}</nav>
      <div class="end-contact">
        <a href="https://wa.me/${phone}" target="_blank" rel="noopener noreferrer">${icon('whatsapp')} (11) 93765-4207</a>
        ${partnerLink}
      </div>
    </div>
    <p class="wrap end-legal">© ${new Date().getFullYear()} Codem. Os projetos exibidos são conceitos com marcas fictícias.</p>
  </footer>`
}

function dock() {
  return `<nav class="dock" aria-label="Atalhos">
    <a href="#planos" class="dock-plans">${icon('tag')}<span>Planos</span></a>
    ${cta('Prévia grátis')}
  </nav>`
}

export function render(template, campaign, origin = '') {
  const c = campaign
  const url = origin && origin + (c ? '/' + c.slug + '/' : '/')
  const cover = origin + '/art/social/' + (c?.slug || 'codem') + '.jpg'
  const title = c ? `Sites para ${c.label} a partir de R$ 90 por mês | Codem` : 'Codem • Seu site no ar por R$ 90 ao mês'
  const description = c
    ? c.lead + ' A partir de R$ 90 por mês, sem entrada, com prévia grátis em até 24 horas.'
    : 'A Codem cria, publica e cuida do site do seu negócio por R$ 90 ao mês, sem entrada. Veja a prévia grátis em até 24 horas e só pague se aprovar. Ou compre o site a partir de R$ 800.'
  const head = `<title>${title}</title>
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
    <meta name="twitter:card" content="summary_large_image">`
  const body = `${header(c)}
    <main id="conteudo" data-campaign="${c?.slug || ''}" data-label="${c?.label || ''}">
      ${c ? pageHero(c) : homeHero()}
      ${marquee(c ? [...c.asks, ...c.features] : campaigns.map((x) => x.label))}
      ${story(c || campaigns[0])}
      ${c ? demo(c) + benefits(c) : concepts()}
      ${included()}
      ${offers()}
      ${steps()}
      ${c ? concepts(c) : ''}
      ${segments(c)}
      ${faq(c)}
      ${finale()}
    </main>
    ${footer(c)}
    ${dock()}
    ${partnerPanel()}`
  return template.replace('<!--codem-head-->', () => head).replace('<!--codem-body-->', () => body)
}
