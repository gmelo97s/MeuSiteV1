import './brief.css'
import { prices } from './prices.js'

const sectors = [
  'Restaurantes',
  'Bares e eventos',
  'Lojas',
  'Beleza e estética',
  'Clínicas',
  'Academias',
  'Escolas',
  'Pet shops',
  'Imobiliárias',
  'Serviços',
  'Outro',
]

const plans = new Map([
  [
    'compra',
    {
      label: 'Compra',
      terms: `A partir de R$ ${prices.compra}. O site é seu.`,
      interest: `compra do site a partir de R$ ${prices.compra}`,
    },
  ],
  [
    'assinatura',
    {
      label: 'Assinatura',
      terms: `R$ ${prices.assinatura} por mês, sem taxa de criação.`,
      interest: `assinatura de R$ ${prices.assinatura} por mês, sem taxa de criação`,
    },
  ],
])

const arrow = '<svg aria-hidden="true" viewBox="0 0 24 24"><path d="M4 12h16m-7-7 7 7-7 7"/></svg>'

const orbit = `
  <div class="brief-art" aria-hidden="true">
    <div class="brief-space">
      <div class="brief-stars"></div>
      <div class="brief-planet"></div>
      <svg class="brief-orbit" viewBox="0 0 100 100" fill="none">
        <circle cx="50" cy="50" r="44" stroke="currentColor" stroke-opacity=".27" stroke-width=".16"/>
        <circle cx="50" cy="50" r="47" stroke="currentColor" stroke-opacity=".45" stroke-width=".8" stroke-dasharray=".12 2.34"/>
        <circle cx="50" cy="50" r="56" stroke="currentColor" stroke-opacity=".17" stroke-width=".12"/>
        <g class="brief-satellite">
          <circle cx="50" cy="6" r="3.2" fill="white" stroke="currentColor" stroke-opacity=".35" stroke-width=".17"/>
          <circle cx="50" cy="6" r="1.7" fill="var(--ember)"/>
        </g>
      </svg>
    </div>
    <div class="brief-brand"></div>
  </div>`

const template = `
  <div class="brief-layout">
    <div class="brief-grip" aria-hidden="true"></div>
    ${orbit}
    <form class="brief-form" method="dialog" novalidate>
      <div class="brief-bar">
        <button class="brief-icon brief-back" type="button" aria-label="Voltar" hidden>${arrow}</button>
        <span id="brief-title">Prévia grátis</span>
        <span class="brief-step" aria-live="polite" aria-atomic="true"></span>
        <button class="brief-icon brief-close" type="button" aria-label="Fechar">
          <svg aria-hidden="true" viewBox="0 0 24 24"><path d="m6 6 12 12M6 18 18 6"/></svg>
        </button>
      </div>
      <div class="brief-panel">
        <h2>Vamos começar pelo seu negócio.</h2>
        <p class="brief-plan" id="brief-plan" hidden><strong></strong><span></span></p>
        <label for="brief-name">Nome do negócio</label>
        <input type="text" id="brief-name" name="organization" autocomplete="organization" enterkeyhint="next" required
          maxlength="70" placeholder="Ex. Café Aurora" aria-describedby="brief-name-error" autofocus>
        <p class="brief-error" id="brief-name-error" role="alert"></p>
        <label for="brief-sector">Ramo de atuação</label>
        <div class="brief-select">
          <select id="brief-sector" name="sector" required aria-describedby="brief-sector-error">
            <option value="" disabled selected>Selecione seu ramo</option>
          </select>
          <svg aria-hidden="true" viewBox="0 0 24 24"><path d="m6 9 6 6 6-6"/></svg>
        </div>
        <p class="brief-error" id="brief-sector-error" role="alert"></p>
        <div class="brief-actions">
          <button class="brief-cta" type="submit">Continuar ${arrow}</button>
          <p>Prévia totalmente grátis em até 24 horas.</p>
        </div>
      </div>
      <div class="brief-panel" hidden>
        <h2>Onde podemos conhecer sua marca?</h2>
        <p id="brief-instagram-note">Se você já tem um perfil, ele ajuda a gente a entender o estilo do seu negócio.</p>
        <label for="brief-instagram">Instagram <span>(opcional)</span></label>
        <input id="brief-instagram" name="instagram" placeholder="@suaempresa" autocomplete="off"
          autocapitalize="none" spellcheck="false" enterkeyhint="done" maxlength="180" aria-describedby="brief-instagram-note brief-instagram-error">
        <p class="brief-error" id="brief-instagram-error" role="alert"></p>
        <div class="brief-actions">
          <button class="brief-cta" type="submit">Revisar pedido ${arrow}</button>
          <button class="brief-skip" type="button">Pular esta etapa</button>
        </div>
      </div>
      <div class="brief-panel" hidden>
        <h2 tabindex="-1" aria-describedby="brief-summary brief-next">Confira a mensagem.</h2>
        <p class="brief-message" id="brief-summary" dir="auto"></p>
        <p id="brief-next">Toque em enviar no WhatsApp para receber sua prévia grátis em até 24 horas.</p>
        <div class="brief-actions">
          <a class="brief-cta brief-send" target="_blank" rel="noopener noreferrer">
            Abrir WhatsApp
            <svg aria-hidden="true" viewBox="0 0 24 24"><path d="M5 19 19 5M6 5h13v13"/></svg>
          </a>
        </div>
      </div>
    </form>
  </div>`

function handleFrom(value) {
  return value
    .trim()
    .replace(/^(?:https?:\/\/)?(?:www\.)?instagram\.com\/([^/?#]+)\/?(?:[?#].*)?$/i, '$1')
    .replace(/^@/, '')
}

// On mobile the keyboard can change the visible area without resizing the page.
function setupSheet(dialog) {
  const viewport = window.visualViewport
  const mobile = matchMedia('(max-width: 740px)')
  const reduced = matchMedia('(prefers-reduced-motion: reduce)')
  const grip = dialog.querySelector('.brief-grip')
  let drag

  function fit() {
    if (!mobile.matches || viewport?.scale > 1) return
    const height = viewport?.height || innerHeight
    const bottom = Math.max(0, innerHeight - height - (viewport?.offsetTop || 0))
    dialog.style.setProperty('--brief-height', height + 'px')
    dialog.style.setProperty('--brief-bottom', bottom + 'px')
    dialog.classList.toggle('brief-short', height < 660)
    dialog.classList.toggle('brief-compact', height < 470)
    if (dialog.open && dialog.contains(document.activeElement)) {
      const field = document.activeElement.getBoundingClientRect()
      const bounds = dialog.getBoundingClientRect()
      if (field.bottom > bounds.bottom - 12) dialog.scrollTop += field.bottom - bounds.bottom + 12
      else if (field.top < bounds.top + 24) dialog.scrollTop -= bounds.top + 24 - field.top
    }
  }

  grip.addEventListener('pointerdown', (event) => {
    if (!event.isPrimary || event.button !== 0) return
    grip.setPointerCapture(event.pointerId)
    drag = { y: event.clientY, time: event.timeStamp }
  })
  grip.addEventListener('pointermove', (event) => {
    if (!drag || !event.isPrimary || reduced.matches) return
    dialog.style.translate = '0 ' + Math.max(0, event.clientY - drag.y) + 'px'
  })
  function release(event) {
    if (!drag || !event.isPrimary) return
    const dy = Math.max(0, event.clientY - drag.y)
    const dismiss =
      event.type === 'pointerup' && (dy > 92 || (dy > 35 && dy > 0.55 * (event.timeStamp - drag.time)))
    drag = null
    dialog.style.removeProperty('translate')
    if (reduced.matches) {
      if (dismiss) dialog.close()
      return
    }
    const animation = dialog.animate(
      [{ translate: '0 ' + dy + 'px' }, { translate: dismiss ? '0 105%' : '0 0' }],
      { duration: dismiss ? 180 : 270, easing: 'cubic-bezier(.2,.78,.18,1)' },
    )
    if (dismiss) animation.onfinish = () => dialog.close()
  }
  grip.addEventListener('pointerup', release)
  grip.addEventListener('pointercancel', release)
  dialog.addEventListener('close', () => {
    if (dialog.open) return
    drag = null
    dialog.style.removeProperty('translate')
    viewport?.removeEventListener('resize', fit)
    viewport?.removeEventListener('scroll', fit)
    window.removeEventListener('resize', fit)
  })
  return () => {
    fit()
    viewport?.addEventListener('resize', fit)
    viewport?.addEventListener('scroll', fit)
    window.addEventListener('resize', fit)
  }
}

export function initBrief({ campaign, phone }) {
  const dialog = document.createElement('dialog')
  dialog.className = 'brief'
  dialog.setAttribute('aria-labelledby', 'brief-title')
  dialog.setAttribute('data-lenis-prevent', '')
  dialog.innerHTML = template
  document.body.append(dialog)
  const fitSheet = setupSheet(dialog)
  const get = (selector) => dialog.querySelector(selector)
  const form = get('form')
  const panels = [...dialog.querySelectorAll('.brief-panel')]
  const name = get('#brief-name')
  const sector = get('#brief-sector')
  const instagram = get('#brief-instagram')
  const back = get('.brief-back')
  const send = get('.brief-send')
  const planNote = get('#brief-plan')
  let plan
  let current = 0
  let trigger

  const initial = campaign?.label || ''
  for (const label of new Set([initial, ...sectors])) {
    if (label) sector.add(new Option(label, label, false, label === initial))
  }

  function error(input, message = '') {
    get('#' + input.id + '-error').textContent = message
    if (!message) return input.removeAttribute('aria-invalid')
    input.setAttribute('aria-invalid', 'true')
    input.focus()
  }

  function showStep(index) {
    dialog.style.setProperty('--brief-direction', index < current ? -1 : 1)
    current = index
    panels.forEach((panel, i) => {
      panel.hidden = i !== index
    })
    back.hidden = index === 0
    get('.brief-step').textContent = `0${index + 1} / 03`
    dialog.style.setProperty('--stage', index)
    dialog.scrollTop = 0
    if (dialog.open) [name, instagram, get('[tabindex="-1"]')][index].focus({ preventScroll: true })
  }

  function review() {
    const handle = handleFrom(instagram.value)
    if (instagram.value.trim() && !/^(?!\.)(?!.*\.\.)(?!.*\.$)[\w.]{1,30}$/.test(handle)) {
      return error(instagram, 'Confira o @ do Instagram ou deixe o campo em branco.')
    }
    const lines = ['Oi, Codem! Quero a prévia grátis do meu site.']
    if (plan) lines.push('Tenho interesse na ' + plan.interest + '.')
    lines.push('', 'Negócio: ' + name.value.trim(), 'Ramo: ' + sector.value)
    if (handle) lines.push('Instagram: @' + handle)
    const message = lines.join('\n')
    get('.brief-message').textContent = message
    send.href = `https://wa.me/${phone}?text=${encodeURIComponent(message)}`
    showStep(2)
  }

  form.addEventListener('submit', (event) => {
    event.preventDefault()
    if (current === 1) return review()
    if (current !== 0) return
    if (!name.value.trim()) return error(name, 'Digite o nome do seu negócio.')
    if (!sector.value) return error(sector, 'Escolha seu ramo de atuação.')
    showStep(1)
  })

  function updateBrand() {
    get('.brief-brand').textContent = name.value.trim() || 'Sua marca'
  }

  form.addEventListener('input', (event) => {
    error(event.target)
    if (event.target === name) updateBrand()
  })
  get('.brief-skip').addEventListener('click', () => {
    instagram.value = ''
    error(instagram)
    review()
  })
  back.addEventListener('click', () => showStep(current - 1))
  get('.brief-close').addEventListener('click', () => dialog.close())

  let outside = false
  dialog.addEventListener('pointerdown', (event) => {
    outside = event.target === dialog
  })
  dialog.addEventListener('click', (event) => {
    if (outside && event.target === dialog) dialog.close()
  })
  dialog.addEventListener('close', () => {
    if (dialog.open) return
    trigger?.focus({ preventScroll: true })
    send.removeAttribute('href')
    get('.brief-message').textContent = ''
  })

  return function open(event) {
    event?.preventDefault?.()
    if (dialog.open) return
    trigger = event?.currentTarget instanceof HTMLElement ? event.currentTarget : document.activeElement
    plan = plans.get(trigger?.dataset?.plan)
    planNote.hidden = !plan
    get('#brief-plan strong').textContent = plan?.label || ''
    get('#brief-plan span').textContent = plan?.terms || ''
    if (plan) dialog.setAttribute('aria-describedby', 'brief-plan')
    else dialog.removeAttribute('aria-describedby')
    ;[name, sector, instagram].forEach((input) => error(input))
    updateBrand()
    showStep(0)
    fitSheet()
    dialog.showModal()
  }
}
