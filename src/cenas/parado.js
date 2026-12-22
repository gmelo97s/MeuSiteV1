import { $, $$ } from '../util/motor.js'
import { mini } from '../pagina/mini.js'

// Para quem pediu menos movimento: nada anda sozinho, mas o nome e o ramo continuam trocando.
export function parado(atual, ouvir) {
  const troca = () => {
    const { r, nome, endereco } = atual()
    const v = { nome, capa: r.capa, endereco, cartao: r.cartao, nova: r.nova, cliente: r.cliente, tempo: r.tempo, apoio: r.apoio, pergunta: r.perguntaAberta || r.pergunta }
    $$('[data-t]').forEach((el) => {
      const x = v[el.dataset.t]
      if (x == null) return
      if (el.tagName === 'IMG') el.src = x
      else el.textContent = x
    })
    $('[data-elo]').textContent = endereco
    $('[data-mini]').innerHTML = mini(r, nome)
  }
  ouvir(troca)
  const tela = $('.aparelho-tela')
  $$('.abas button').forEach((b) =>
    b.addEventListener('click', () => {
      const volta = b.dataset.porta === 'cliente'
      $$('.abas button').forEach((x) => x.setAttribute('aria-pressed', String(x === b)))
      $('.mini-volta', tela).style.display = volta ? 'flex' : ''
    }),
  )
}
