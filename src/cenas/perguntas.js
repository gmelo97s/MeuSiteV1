import { $, $$, sobe } from '../util/motor.js'

// As perguntas viram conversa: a pessoa toca, o Guilherme digita e responde.
export function perguntas() {
  const papo = $('.papo')
  const fio = $('.papo-fio', papo)
  const op = $('.papo-opcoes', papo)
  const lista = $$('details', op).map((d) => [$('summary', d).textContent, $('p', d).textContent])
  papo.classList.add('vivo')
  op.replaceChildren(
    ...lista.map(([q, a]) => {
      const b = document.createElement('button')
      b.type = 'button'
      b.textContent = q
      b.addEventListener('click', () => {
        const proximo = b.nextElementSibling || b.previousElementSibling
        b.remove()
        if (proximo) proximo.focus({ preventScroll: true })
        fala('sua', q)
        const p = document.createElement('p')
        p.className = 'minha pontos'
        p.innerHTML = '<i></i><i></i><i></i>'
        p.setAttribute('aria-hidden', 'true')
        setTimeout(() => fio.append(p), 320)
        setTimeout(() => {
          p.remove()
          fala('minha', a)
        }, 320 + Math.min(1500, 500 + a.length * 7))
      })
      return b
    }),
  )
  function fala(quem, t) {
    const p = document.createElement('p')
    p.className = quem
    p.textContent = t
    fio.append(p)
  }
  fala('minha', 'Oi! Toque em qualquer uma.')
  sobe($('.perguntas h2'))
}
