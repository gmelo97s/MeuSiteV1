import { icon } from './brand.js'

// Buscas de exemplo do cartão ao lado do astronauta. Só frases comuns, sem empresa nenhuma.
export const searches = [
  'pizzaria aberta agora',
  'dentista perto de mim',
  'bolsa de couro marrom',
  'banho e tosa hoje',
  'salão aberto sábado',
  'aula de inglês',
]

export function rival() {
  return `<div class="rival found" aria-hidden="true">
      <p class="rival-query">${icon('search')}<span data-query>${searches[0]}</span><i></i></p>
      <ul>
        <li><b></b>Seu concorrente</li>
        <li><b></b>Você <span>não apareceu</span></li>
      </ul>
    </div>`
}
