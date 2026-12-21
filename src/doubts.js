import { play } from './brand.js'
import { prices } from './prices.js'

// O que o dono pensa, e a resposta em dois tempos: a preparação e a frase que fica.
const doubts = [
  ['Meu cliente já me conhece.', 'O de hoje, sim.', 'O de amanhã vai te procurar no celular.'],
  ['Eu já tenho Instagram.', 'O Instagram faz te acharem.', 'O site faz te escolherem.'],
  ['Site é caro.', 'A prévia é grátis.', `O site sai por R$&nbsp;${prices.assinatura} ao mês.`],
  ['Não tenho tempo pra isso.', 'Você manda um áudio.', 'A gente monta o site.'],
  ['Não entendo nada de internet.', 'Nem precisa.', 'É só dizer se gostou.'],
  ['Já paguei alguém que sumiu.', 'Aqui você vê primeiro.', 'E só paga se aprovar.'],
]

export function objections() {
  return `<section class="doubts section" id="objecoes" aria-labelledby="doubts-title">
    <div class="wrap">
      <h2 id="doubts-title" data-rise>Eu sei o que você<br> está pensando<i>.</i></h2>
      <div class="doubts-grid">
        <div class="doubts-list" role="group" aria-label="Escolha o que você está pensando">
          ${doubts
            .map(
              ([doubt], i) =>
                `<button type="button" class="doubt" aria-pressed="${!i}" aria-describedby="resposta-${i}"><span>${doubt}</span></button>`,
            )
            .join('')}
        </div>
        <div class="answers">
          ${doubts
            .map(
              ([, setup, punch], i) =>
                `<p class="answer${i ? '' : ' on'}" id="resposta-${i}"><span>${setup}</span> <strong>${punch}</strong></p>`,
            )
            .join('')}
          <p class="answer" aria-hidden="true"><span>Sobrou alguma?</span> <strong>Manda no WhatsApp.</strong></p>
        </div>
      </div>
      <button type="button" class="doubts-pause" aria-label="Pausar as respostas" aria-pressed="false">${play}<span></span></button>
    </div>
  </section>`
}
