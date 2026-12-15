export const compact = matchMedia('(max-width: 740px)')

export function mobileNavigation(reduced) {
  const steps = document.querySelector('.process-list')
  const controls = [...document.querySelectorAll('.step-nav button')]
  const stepSize = () => steps.children[1].offsetLeft - steps.children[0].offsetLeft
  steps.addEventListener(
    'scroll',
    () => {
      const index = Math.round(steps.scrollLeft / stepSize())
      controls.forEach((control, i) => control.setAttribute('aria-pressed', String(index === i)))
    },
    { passive: true },
  )
  controls.forEach((control, i) =>
    control.addEventListener('click', () => {
      steps.scrollTo({ left: stepSize() * i, behavior: reduced.matches ? 'instant' : 'smooth' })
    }),
  )

  const html = document.documentElement
  const tabs = Array.from(document.querySelectorAll('.stations a'))
  const switches = document.querySelector('.switches')
  const menu = document.querySelector('#menu')
  const order = tabs.map((t) => t.dataset.tab)
  const station = () => order.find((t) => '#' + t === location.hash) || 'inicio'
  const positions = new Map()
  let active

  function activate(anchor, remember) {
    const previous = active
    active = station()
    if (previous) positions.set(previous, scrollY)
    html.dataset.mobile = active
    tabs.forEach((tab, i) => {
      if (tab.dataset.tab === active) {
        tab.setAttribute('aria-current', 'page')
        tab.parentElement.style.setProperty('--tab', i)
      } else tab.removeAttribute('aria-current')
    })
    if (switches) menu.before(switches)
    if (anchor && !['#projetos', '#planos', '#solucoes', '#topo'].includes(anchor)) {
      document.getElementById(anchor.slice(1))?.scrollIntoView({ behavior: 'instant' })
    } else {
      const top = previous !== active && remember ? positions.get(active) || 0 : 0
      scrollTo({ top, behavior: 'instant' })
    }
    if (previous && previous !== active && !reduced.matches) {
      const dir = Math.sign(order.indexOf(active) - order.indexOf(previous))
      document.querySelector('main').animate(
        [
          { opacity: 0.1, transform: 'translateX(' + dir * 32 + 'px)' },
          { opacity: 1, transform: 'none' },
        ],
        { duration: 390, easing: 'cubic-bezier(.16,.78,.22,1)' },
      )
    }
    window.dispatchEvent(new Event('app:tab'))
  }

  function setup() {
    if (compact.matches) {
      steps.tabIndex = 0
      activate(location.hash, false)
    } else {
      steps.removeAttribute('tabindex')
      delete html.dataset.mobile
      if (switches) document.querySelector('.console').append(switches)
      active = null
    }
  }
  document.addEventListener('click', (event) => {
    if (
      !compact.matches ||
      event.defaultPrevented ||
      event.ctrlKey ||
      event.metaKey ||
      event.shiftKey ||
      event.altKey
    )
      return
    const link = event.target.closest('a[href^="#"]')
    if (!link || link.matches('.try')) return
    event.preventDefault()
    if (link.hash !== location.hash) history.pushState(null, '', link.hash)
    activate(link.hash, link.hasAttribute('data-tab'))
    if (!link.hasAttribute('data-tab')) {
      const dest = document.getElementById(link.hash.slice(1))
      if (dest) {
        dest.tabIndex = -1
        dest.focus({ preventScroll: true })
      }
    }
  })
  window.addEventListener('popstate', () => {
    if (compact.matches) activate(location.hash, true)
  })
  compact.addEventListener('change', setup)
  setup()
}
