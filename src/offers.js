import { icon, tag, phone } from './brand.js'
import { prices } from './prices.js'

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

function offer(title, term, amount, unit, subtitle, copy, asset, plan) {
  const text = 'Oi, Codem! Quero uma prévia grátis e tenho interesse na ' + plan + ' do site.'
  return `<article class="offer offer-${plan}">
    <div class="offer-object" aria-hidden="true"><img src="/art/${asset}.webp" width="600" height="600" alt="" loading="lazy" decoding="async"></div>
    <h3>${title}</h3>
    <p class="offer-value"><span>${term}</span><strong><small>R$</small> ${amount}</strong> ${unit}</p>
    <div class="offer-summary">
      <strong>${subtitle}</strong>
      <p>${copy}</p>
    </div>
    <a href="${contact(text)}" data-brief data-plan="${plan}" class="action">
      <span>Quero <b>${plan === 'compra' ? 'comprar' : 'assinar'}</b></span> ${icon('up')}
    </a>
  </article>`
}

// O que a Codem resolve nos dois formatos, em palavras de quem nunca teve um site.
const handled = [
  'Endereço do site',
  'Hospedagem e segurança',
  'Preparação para o Google',
  'Códigos para anunciar na Meta e no Google',
]

export function offers() {
  return `<section class="offers" id="planos" aria-labelledby="offers-title">
    <div class="wrap">
      <div class="offers-head" data-rise>
        ${tag('Planos e valores')}
        <h2 id="offers-title">Comprar ou assinar<i>?</i></h2>
        <p>Você recebe a <strong>prévia grátis em até 24 horas</strong> nos dois formatos. Teste primeiro e escolha depois.</p>
      </div>
      <div class="offer-pair">
        ${offer('Compra', 'A partir de', prices.compra, '', 'O site é seu.', 'Você paga uma vez pelo site completo. O valor final depende das páginas e dos recursos que escolher.', 'chave', 'compra')}
        ${offer('Assinatura', 'Sem taxa de criação', prices.assinatura, 'por mês', 'Só a mensalidade.', 'É como assinar um streaming. Você não precisa comprar o site. Ele fica no ar enquanto a assinatura estiver ativa.', 'infinito', 'assinatura')}
      </div>
      <div class="offer-both" data-rise>
        <h3>Nos dois, a parte técnica é com a gente.</h3>
        <ul>${handled.map((item) => `<li>${icon('check')}${item}</li>`).join('')}</ul>
      </div>
    </div>
  </section>`
}
