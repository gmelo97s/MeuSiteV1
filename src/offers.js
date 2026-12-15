import { icon, tag, phone } from './brand.js'

const partnership = 'Oi, Codem! Quero conversar sobre uma parceria para oferecer sites aos meus clientes.'
const contact = (text) => 'https://wa.me/' + phone + '?text=' + encodeURIComponent(text)
export const partnerLink = `<a class="partner-link" href="${contact(partnership)}" aria-haspopup="dialog">Seja parceiro</a>`

export function partnerPanel() {
  return `<dialog class="partner" id="parceiros" aria-labelledby="partner-title">
    <form method="dialog"><button type="submit" aria-label="Fechar parcerias">${icon('close')}</button></form>
    ${tag('Parcerias Codem')}
    <h2 id="partner-title">Vamos criar<br>sites juntos<i>?</i></h2>
    <p>Quer oferecer sites da Codem aos seus clientes? Conte um pouco sobre o seu trabalho.</p>
    <fieldset><legend>Como você atua?</legend>
      <div>${[
        ['Social media', 'Trabalho com social media.'],
        ['Gestão de tráfego', 'Trabalho com gestão de tráfego.'],
        ['Agência', 'Represento uma agência.'],
        ['Outra área', ''],
      ]
        .map(
          ([label, message]) => `
        <label><input type="radio" name="parceria" value="${message}"><span>${label}</span></label>`,
        )
        .join('')}
      </div>
    </fieldset>
    <a href="${contact(partnership)}" class="action" target="_blank" rel="noopener noreferrer">Conversar no WhatsApp ${icon('up')}</a>
  </dialog>`
}

// Os três níveis da assinatura e a compra. Mude preços e itens só aqui:
// os cartões, o pedido de prévia e as dúvidas leem desta lista.
export const plans = [
  {
    id: 'essencial',
    name: 'Essencial',
    price: '90',
    fit: 'Para sair do PDF e do direct.',
    intro: 'Seu negócio com endereço próprio na internet:',
    items: [
      'Site de uma página com a cara da sua marca',
      'Endereço .com.br, hospedagem e cadeado de segurança',
      'Botão do WhatsApp, mapa, horários e redes',
      'Preparado para aparecer no Google',
      '1 ajuste por mês em texto, foto ou preço',
    ],
  },
  {
    id: 'profissional',
    name: 'Profissional',
    price: '190',
    fit: 'Para vender pelo site.',
    intro: 'Tudo do Essencial, e mais:',
    badge: 'Recomendado',
    items: [
      'Até 5 páginas, ou cardápio e catálogo com preços',
      'Pedido, reserva ou orçamento que chega pronto no WhatsApp',
      'Pronto para anunciar no Instagram e no Google',
      'Até 4 ajustes por mês',
      'Resumo mensal de visitas e cliques no WhatsApp',
    ],
  },
  {
    id: 'completo',
    name: 'Completo',
    price: '490',
    fit: 'Para ter um sistema sob medida.',
    intro: 'Tudo do Profissional, e mais:',
    items: [
      'Sistema próprio: reservas com painel, carrinho ou área do cliente',
      'Recursos que impressionam: busca por voz, sugestões e 3D',
      'Uma página nova por mês para suas campanhas',
      'Ajustes com prioridade toda semana',
      'Perfil da Empresa no Google cuidado junto com o site',
    ],
  },
]

export const purchase = { id: 'compra', name: 'Compra', price: '800' }

export const planTerms = new Map([
  ...plans.map((p) => [
    p.id,
    {
      label: 'Plano ' + p.name,
      terms: 'R$ ' + p.price + ' por mês, sem entrada.',
      interest: 'assinatura do plano ' + p.name + ' (R$ ' + p.price + ' por mês)',
    },
  ]),
  [
    'compra',
    {
      label: 'Compra',
      terms: 'A partir de R$ 800. O site é seu.',
      interest: 'compra do site a partir de R$ 800',
    },
  ],
])

const ask = (text) => 'Oi, Codem! Quero uma prévia grátis e tenho interesse ' + text + '.'

function tier(plan) {
  return `<article class="tier tier-${plan.id}" aria-labelledby="tier-${plan.id}">
    <header>
      <h3 id="tier-${plan.id}">${plan.name}</h3>
      ${plan.badge ? `<span class="tier-badge">${plan.badge}</span>` : ''}
    </header>
    ${plan.badge ? '<div class="tier-object" aria-hidden="true"><img src="/art/infinito.webp" width="600" height="600" alt="" loading="lazy" decoding="async"></div>' : ''}
    <p class="tier-fit">${plan.fit}</p>
    <p class="offer-value"><strong><small>R$</small> ${plan.price}</strong> <span class="unit">por mês</span></p>
    <a href="${contact(ask('no plano ' + plan.name))}" data-brief data-plan="${plan.id}" class="action">
      <span>Começar no <b>${plan.name}</b></span> ${icon('up')}
    </a>
    <div class="tier-list">
      <p>${plan.intro}</p>
      <ul>${plan.items.map((item) => `<li>${icon('check')}<span>${item}</span></li>`).join('')}</ul>
    </div>
  </article>`
}

export function offers() {
  return `<section class="offers" id="planos" aria-labelledby="offers-title">
    <div class="wrap">
      <div class="offers-head" data-rise>
        ${tag('Planos e valores')}
        <h2 id="offers-title">Seu site no ar por <span>R$ 90</span> ao mês<i>.</i></h2>
        <p>Sem entrada e sem taxa de criação. Você recebe a <strong>prévia grátis em até 24 horas</strong> e só começa a pagar se aprovar.</p>
      </div>
      <ul class="offer-perks" aria-label="Incluso em todos os planos">
        <li>${icon('check')}Sem entrada</li>
        <li>${icon('check')}Prévia grátis em 24 h</li>
        <li>${icon('check')}Domínio e hospedagem inclusos</li>
        <li>${icon('check')}Troque de plano quando quiser</li>
      </ul>
      <div class="tiers">${plans.map(tier).join('')}</div>
      <article class="offer offer-compra" aria-labelledby="buy-title">
        <div class="offer-object" aria-hidden="true"><img src="/art/chave.webp" width="600" height="600" alt="" loading="lazy" decoding="async"></div>
        <div class="buy-copy">
          <p class="buy-kicker">Prefere não ter mensalidade?</p>
          <h3 id="buy-title">Compre o site. Ele é seu.</h3>
          <p>Você paga uma vez pelo site completo, no Pix, no cartão ou parcelado. O valor final depende das páginas e dos recursos que escolher.</p>
        </div>
        <div class="buy-side">
          <p class="offer-value"><span>A partir de</span><strong><small>R$</small> ${purchase.price}</strong></p>
          <a href="${contact(ask('na compra do site'))}" data-brief data-plan="compra" class="action">
            <span>Quero <b>comprar</b></span> ${icon('up')}
          </a>
        </div>
      </article>
    </div>
  </section>`
}
