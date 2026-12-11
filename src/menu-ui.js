import { dishes, drinks, sides } from './dishes.js'

// Se o classificador não carregar, use apenas frases exatas da interface.
// Nunca tente inferir uma restrição alimentar neste caminho.
function offline(query) {
  const choice = [
    /^(pizza|pizza margherita|pra dividir)$/,
    /^(burger|hambúrguer|duplo da casa|bem caprichado)$/,
    /^(salada|salada tropical|sem carne|quero algo leve)$/,
    /^(massa|linguine ao sugo|macarrão)$/,
  ].findIndex((pattern) => pattern.test(query.toLowerCase()))
  const dish = dishes[choice]
  if (dish) return { ...dish, item: dish.id, ai: false }
  return { reason: 'O assistente está indisponível. Você ainda pode escolher um prato no cardápio.' }
}

function listen(button, input, status, submit) {
  const Recognition = window.SpeechRecognition || window.webkitSpeechRecognition
  let recognition
  function finish(text = '') {
    const active = recognition
    recognition = null
    active?.abort()
    button.setAttribute('aria-pressed', 'false')
    button.title = 'Buscar por voz'
    button.setAttribute('aria-label', button.title)
    status.textContent = text
  }
  button.addEventListener('click', () => {
    if (recognition) return finish()
    if (!Recognition) {
      input.focus()
      return finish('Este navegador não oferece busca por voz. Digite seu pedido.')
    }
    try {
      const session = new Recognition()
      recognition = session
      session.lang = 'pt-BR'
      session.onresult = (event) => {
        if (session !== recognition) return
        const words = event.results[0][0].transcript.trim()
        if (!words) return finish('Não ouvi seu pedido. Tente de novo ou digite.')
        finish()
        submit(words)
      }
      session.onerror = (event) => {
        if (session !== recognition) return
        const blocked = ['not-allowed', 'service-not-allowed'].includes(event.error)
        finish(
          blocked
            ? 'Microfone bloqueado. Libere o acesso ou digite seu pedido.'
            : 'Não consegui ouvir. Tente de novo ou digite.',
        )
      }
      session.onend = () => {
        if (session === recognition) finish('Não ouvi seu pedido. Tente de novo ou digite.')
      }
      session.start()
      button.setAttribute('aria-pressed', 'true')
      button.title = 'Cancelar escuta'
      button.setAttribute('aria-label', button.title)
      status.textContent = 'Ouvindo…'
    } catch {
      finish('A busca por voz está indisponível. Digite seu pedido.')
    }
  })
  const stop = () => {
    if (recognition) finish()
  }
  input.addEventListener('input', stop)
  window.addEventListener('app:tab', stop)
  document.addEventListener('visibilitychange', stop)
  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape') stop()
  })
  return stop
}

function configureOrder(dialog) {
  const output = dialog.querySelector('output')
  const note = dialog.querySelector('textarea')
  const adjust = dialog.querySelectorAll('[data-adjust]')
  let items, count

  function render() {
    const total = items.reduce((sum, item) => sum + item.price, 0) * count
    dialog.querySelectorAll('li').forEach((row, i) => {
      row.querySelector('span').textContent = 'R$ ' + items[i].price * count
    })
    output.value = count
    adjust[0].disabled = count === 1
    adjust[1].disabled = count === 9
    dialog.querySelector('.br-sum strong').textContent = 'Total R$ ' + total
    const lines = items.map((item) => `${count} × ${item.name}`)
    if (note.value.trim()) lines.push('Obs. ' + note.value.trim())
    dialog.querySelector('.br-message').textContent = [
      'Oi, Brasa! Quero pedir',
      ...lines,
      'Total R$ ' + total,
    ].join('\n')
  }
  note.addEventListener('input', render)
  adjust.forEach((button) =>
    button.addEventListener('click', () => {
      count += Number(button.dataset.adjust)
      render()
    }),
  )
  dialog.addEventListener('click', (event) => {
    if (event.target === dialog) dialog.close()
  })
  return (selected) => {
    if (selected[0] !== items?.[0]) {
      note.value = ''
      count = 1
    }
    items = selected
    dialog.querySelector('ol').innerHTML = items.map((item) => `<li>${item.name}<span></span></li>`).join('')
    render()
    dialog.showModal()
    dialog.scrollTop = 0
  }
}

export function initMenu() {
  const app = document.querySelector('#cardapio')
  if (!app) return
  const $ = (selector) => app.querySelector(selector)
  const input = $('#br-query')
  const status = $('.br-status')
  const product = $('.br-product')
  const stage = $('.br-stage')
  const result = $('.br-result')
  const unknown = $('.br-unknown')
  const extras = [...app.querySelectorAll('.br-extra')]
  const tabs = [...app.querySelectorAll('[data-main]')]
  const openOrder = configureOrder($('.br-order'))
  const reduced = matchMedia('(prefers-reduced-motion: reduce)')
  let current,
    sequence = 0

  function selected() {
    const active = extras.filter((button) => button.getAttribute('aria-pressed') === 'true')
    return [current.item, ...active.map((button) => current[button.dataset.extra])]
  }
  function recalc() {
    const total = selected().reduce((sum, item) => sum + item.price, 0)
    $('.br-result .br-submit strong').textContent = 'R$ ' + total
  }
  function suggest(item, pairing = item) {
    stopVoice()
    sequence++
    status.textContent = ''
    unknown.hidden = true
    stage.hidden = result.hidden = false
    current = {
      item,
      side: sides.find((side) => side.id === pairing.side),
      drink: drinks.find((drink) => drink.id === pairing.drink),
    }
    tabs.forEach((tab) => tab.setAttribute('aria-pressed', String(tab.dataset.main === item.id)))
    const pizza = item.id === 'pizza'
    $('.br-product img').hidden = $('[data-pizza]').hidden = !pizza
    $('.br-product .br-photo').hidden = pizza
    $('.br-product .br-photo').dataset.food = item.id
    $('.br-dish h3').textContent = item.name
    $('.br-dish strong').textContent = 'R$ ' + item.price
    $('.br-dish p').textContent = item.description
    $('.br-combo h4').textContent = pairing.ai ? 'Sugestão da IA' : 'Sugestão do cardápio'
    $('.br-combo p').textContent = pairing.reason
    extras.forEach((button) => {
      const choice = current[button.dataset.extra]
      button.setAttribute('aria-pressed', 'false')
      button.hidden = !choice
      if (!choice) return
      button.querySelector('.br-photo').dataset.food = choice.id
      button.querySelector('strong').textContent = choice.name
      button.querySelector('small').textContent = '+ R$ ' + choice.price
      button.title = choice.description
    })
    recalc()
    if (!reduced.matches && sequence > 1) {
      product.animate(
        [
          { opacity: 0.18, transform: 'translateY(16px) rotate(-6deg) scale(.86)' },
          { opacity: 1, transform: 'none' },
        ],
        { duration: 550, easing: 'cubic-bezier(.16,.79,.21,1)' },
      )
    }
  }
  async function search(value) {
    stopVoice()
    const query = value.trim().slice(0, 180)
    if (!query) {
      status.textContent = 'Diga ou digite o que você quer comer.'
      input.focus()
      return
    }
    input.value = query
    input.blur()
    status.textContent = 'Combinando sabores…'
    const request = ++sequence
    let answer
    try {
      const { recommend } = await import('./recommend.js')
      answer = await recommend(query)
    } catch {
      answer = offline(query)
    }
    if (sequence !== request) return
    const dish = dishes.find((dish) => dish.id === answer.item)
    if (dish) suggest(dish, answer)
    else {
      status.textContent = ''
      stage.hidden = result.hidden = true
      unknown.hidden = false
      $('.br-unknown p').textContent = answer.reason
    }
  }
  const stopVoice = listen($('.br-mic'), input, status, search)
  input.addEventListener('input', () => {
    sequence++
    status.textContent = ''
  })
  app.addEventListener('click', (event) => {
    if (!event.target.closest('.br-search')) stopVoice()
  })
  $('.br-search form').addEventListener('submit', (event) => {
    event.preventDefault()
    search(input.value)
  })
  app.querySelectorAll('.br-chips button').forEach((button) => {
    button.addEventListener('click', () => search(button.textContent))
  })
  function select(index) {
    input.value = ''
    suggest(dishes[index])
  }
  $('.br-unknown button').addEventListener('click', () => select(0))
  tabs.forEach((tab, i) => tab.addEventListener('click', () => select(i)))
  extras.forEach((button) =>
    button.addEventListener('click', () => {
      button.setAttribute('aria-pressed', button.getAttribute('aria-pressed') !== 'true')
      recalc()
    }),
  )
  $('.br-result .br-submit').addEventListener('click', () => openOrder(selected()))
  suggest(dishes[0])

  let start = 0
  $('.br-art').addEventListener('pointerdown', (event) => {
    start = event.clientX
    event.currentTarget.setPointerCapture(event.pointerId)
  })
  $('.br-art').addEventListener('pointerup', (event) => {
    const delta = start - event.clientX
    if (Math.abs(delta) < 50) return
    select((dishes.indexOf(current.item) + Math.sign(delta) + dishes.length) % dishes.length)
  })
  stage.addEventListener('pointermove', (event) => {
    if (reduced.matches || event.pointerType !== 'mouse') return
    const rect = stage.getBoundingClientRect()
    const x = (event.clientX - rect.x) / rect.width - 0.5
    const y = (event.clientY - rect.y) / rect.height - 0.5
    product.style.transform = `translate(${x * 18}px, ${y * 12}px) rotateX(${-y * 12}deg) rotateY(${x * 12}deg)`
  })
  stage.addEventListener('pointerleave', () => {
    product.style.transform = ''
  })
}
