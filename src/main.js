import { initOffers } from './offers-ui.js'
import { initShowcase } from './showcase-ui.js'
import { initPrelude } from './prelude.js'
import { initLaunch } from './launch-motion.js'
import { mobileNavigation, compact } from './mobile.js'
import { findSegment } from './search.js'
import { initBrief } from './brief.js'
import { phone } from './brand.js'
import { initJourney } from './journey-ui.js'
import { initSpace } from './space.js'
import { initRival } from './rival-ui.js'
import { initDoubts } from './doubts-ui.js'

const $ = (selector, parent = document) => parent.querySelector(selector)
const $$ = (selector, parent = document) => [...parent.querySelectorAll(selector)]
const reduced = window.matchMedia('(prefers-reduced-motion: reduce)')
const { campaign: slug, label } = $('main').dataset
const openBrief = initBrief({ phone, campaign: slug ? { slug, label } : null })
$$('[data-brief]').forEach((button) => button.addEventListener('click', openBrief))

function navigation() {
  const menu = $('#menu')
  const nav = $('#nav')
  const dropdown = $('.dropdown')
  function toggle(active) {
    menu.setAttribute('aria-expanded', String(active))
    menu.setAttribute('aria-label', active ? 'Fechar menu' : 'Abrir menu')
    nav.classList.toggle('visible', active)
    dropdown.open = false
  }
  menu.addEventListener('click', () => {
    toggle(!nav.classList.contains('visible'))
    if (nav.classList.contains('visible')) $('a', nav).focus({ preventScroll: true })
  })
  $('header').addEventListener('focusout', (e) => {
    if (e.relatedTarget && !$('header').contains(e.relatedTarget)) toggle(false)
  })
  document.addEventListener('click', (e) => {
    if (!e.target.closest('header') || e.target.closest('header a')) toggle(false)
    else if (!dropdown.contains(e.target)) dropdown.open = false
  })
  document.addEventListener('keydown', (e) => {
    if (e.key !== 'Escape') return
    if (dropdown.open) {
      dropdown.open = false
      $('summary', dropdown).focus()
    } else if (nav.classList.contains('visible')) {
      toggle(false)
      menu.focus()
    }
  })
}

function media() {
  const audio = $('audio')
  const sound = $('[data-sound]')
  const film = $('.film')
  const video = $('video', film)
  let enabled = false

  function displaySound(on) {
    enabled = on
    sound.setAttribute('aria-label', on ? 'Desligar o som' : 'Ligar o som')
    sound.setAttribute('aria-pressed', String(on))
    $('b span', sound).textContent = on ? 'ligado' : 'desligado'
  }
  function syncAudio() {
    if (!audio) return
    if (!enabled || film.open || document.hidden) audio.pause()
    else
      audio.play().catch(() => {
        if (!film.open && !document.hidden) displaySound(false)
      })
  }
  if (audio) {
    audio.volume = 0.4
    sound.addEventListener('click', () => {
      displaySound(!enabled)
      syncAudio()
    })
    document.addEventListener('visibilitychange', syncAudio)
  }
  $$('[data-film]').forEach((trigger) =>
    trigger.addEventListener('click', () => {
      film.showModal()
      syncAudio()
      video.play().catch(() => {}) // Safari can require a tap on native controls.
    }),
  )
  $('.close-film').addEventListener('click', () => film.close())
  film.addEventListener('click', (e) => {
    if (e.target === film) film.close()
  })
  film.addEventListener('close', () => {
    video.pause()
    video.currentTime = 0
    $('details', film).open = false
    syncAudio()
  })
}

function gallery() {
  const screen = $('.screen')
  const buttons = $$('.project')
  const panels = $$('.case')
  let current = $('.case:not([hidden])')
  const initial = buttons[panels.indexOf(current)]
  if (!compact.matches && initial !== buttons[0]) {
    const track = initial.parentElement
    track.scrollLeft = initial.offsetLeft - buttons[0].offsetLeft
  }
  const paused = new Set()
  const lite = navigator.connection?.saveData || /2g/.test(navigator.connection?.effectiveType)
  let visible = false

  function playback(panel, play) {
    const toggle = $('.toggle-video', panel)
    toggle.setAttribute('aria-label', play ? 'Pausar demonstração' : 'Reproduzir demonstração')
    toggle.setAttribute('aria-pressed', String(play))
    $$('video', panel).forEach((video) => {
      if (!play || (compact.matches && video.closest('.laptop'))) return video.pause()
      if (!video.src) video.src = '/media/' + video.dataset.file + (lite ? '-s' : '') + '.mp4'
      video.play().catch((error) => {
        if (error.name !== 'AbortError' && panel === current) {
          paused.add(panel)
          playback(panel, false)
        }
      })
    })
  }
  function sync() {
    playback(
      current,
      visible && !paused.has(current) && !document.hidden && !$('dialog[open]') && !lite && !reduced.matches,
    )
  }
  const observer = new IntersectionObserver(
    ([entry]) => {
      visible = entry.isIntersecting
      sync()
    },
    { threshold: 0.12 },
  )
  observer.observe(screen)
  document.addEventListener('visibilitychange', sync)
  reduced.addEventListener('change', sync)
  $$('dialog').forEach((dialog) => dialog.addEventListener('toggle', sync))
  function select(index) {
    const panel = panels[index]
    if (!panel || panel === current) return
    playback(current, false)
    current.hidden = !compact.matches
    current.inert = compact.matches
    current = panel
    panel.hidden = panel.inert = false
    buttons.forEach((btn, j) => btn.setAttribute('aria-pressed', String(index === j)))
    const track = buttons[index].parentElement
    if (track.scrollWidth > track.clientWidth) {
      track.scrollBy({
        left: buttons[index].getBoundingClientRect().left - (innerWidth - buttons[index].offsetWidth) / 2,
        behavior: reduced.matches ? 'instant' : 'smooth',
      })
    }
    sync()
  }

  const stride = () => (screen.scrollWidth - screen.clientWidth) / (panels.length - 1)
  function align() {
    if (compact.matches && screen.offsetWidth) screen.scrollLeft = panels.indexOf(current) * stride()
  }
  function layout() {
    panels.forEach((panel) => {
      panel.hidden = !compact.matches && panel !== current
      panel.inert = compact.matches && panel !== current
    })
    align()
    sync()
  }
  compact.addEventListener('change', layout)
  window.addEventListener('app:tab', align)
  new ResizeObserver(align).observe(screen)
  layout()
  screen.addEventListener(
    'scroll',
    () => {
      if (compact.matches && stride() > 0) select(Math.round(screen.scrollLeft / stride()))
    },
    { passive: true },
  )
  buttons.forEach((button, i) => {
    const panel = panels[i]
    button.addEventListener('click', () => {
      if (compact.matches) {
        screen.scrollTo({ left: i * stride(), behavior: reduced.matches ? 'instant' : 'smooth' })
      } else select(i)
    })
    $('.enlarge', panel).addEventListener('click', async () => {
      if (document.fullscreenElement) return document.exitFullscreen()
      playback(panel, true)
      const video = $('.phone video', panel)
      if (video.webkitEnterFullscreen) {
        try {
          video.webkitEnterFullscreen()
          return
        } catch {}
      }
      const stage = $('.stage', panel)
      if (stage.requestFullscreen) {
        try {
          await stage.requestFullscreen()
          return
        } catch {}
      }
      stage.classList.toggle('expanded')
    })
    const toggle = $('.toggle-video', panel)
    toggle.addEventListener('click', () => {
      const playing = toggle.getAttribute('aria-pressed') === 'true'
      if (playing) paused.add(panel)
      else paused.delete(panel)
      playback(panel, !playing)
    })
  })
}

function directory() {
  const list = $('.collection')
  const prev = $('[data-prev]'),
    next = $('[data-next]')
  const posters = $$('.poster', list)
  const form = $('.finder')
  const input = $('input', form)
  const result = $('.match', form)
  const other = $('.another', form)
  const motion = $('.motion-toggle')
  new IntersectionObserver(([entry]) => list.classList.toggle('moving', entry.isIntersecting)).observe(list)
  function search() {
    const query = input.value.trim()
    const sector = findSegment(query)
    const poster = posters.find((item) => item.dataset.segment === sector)
    list.classList.toggle('searching', Boolean(poster))
    posters.forEach((item) => item.classList.toggle('found', item === poster))
    result.hidden = !poster
    other.hidden = !!poster || query.length < 3
    if (poster && compact.matches) list.prepend(poster)
    if (!poster && posters.some((item, i) => item !== list.children[i]))
      posters.forEach((item) => list.append(item))
    if (!poster) return
    $('span', result).textContent =
      'Ver sites para ' + $('.poster-bottom', poster).textContent.trim().toLowerCase()
    result.href = poster.href
    if (list.scrollWidth > list.clientWidth) {
      list.scrollTo({
        left: poster.offsetLeft - posters[0].offsetLeft,
        behavior: reduced.matches ? 'instant' : 'smooth',
      })
    }
  }
  form.addEventListener('submit', (event) => {
    event.preventDefault()
    if (!result.hidden) result.click()
    else if (!other.hidden) other.click()
  })
  input.addEventListener('input', search)
  motion.addEventListener('click', () => {
    const paused = list.classList.toggle('paused')
    motion.setAttribute('aria-pressed', String(paused))
    motion.setAttribute('aria-label', paused ? 'Retomar órbita' : 'Pausar órbita')
  })
  search()
  function update() {
    prev.disabled = list.scrollLeft <= 1
    next.disabled = list.scrollLeft >= list.scrollWidth - list.clientWidth - 1
  }
  list.addEventListener('scroll', update, { passive: true })
  new ResizeObserver(update).observe(list)
  for (const [button, direction] of [
    [prev, -1],
    [next, 1],
  ]) {
    button.addEventListener('click', () => {
      const width = list.children[1].offsetLeft - list.children[0].offsetLeft
      const count = Math.max(1, Math.floor((innerWidth * 0.84) / width))
      list.scrollBy({ left: width * count * direction, behavior: reduced.matches ? 'instant' : 'smooth' })
    })
  }
}

function demonstration() {
  const demo = $('.demo')
  const items = ['.demo-open', '.demo-options', '.demo-result'].map((s) => $(s, demo))
  const message = $('[data-reply]', demo)
  function show(index) {
    demo.classList.toggle('testing', index !== 0)
    items.forEach((item, i) => (item.hidden = i !== index))
    $('button', items[index]).focus({ preventScroll: true })
  }
  $('.try').addEventListener('click', (event) => {
    event.preventDefault()
    show(1)
    demo.scrollIntoView({ behavior: reduced.matches ? 'instant' : 'smooth', block: 'center' })
  })
  $('button', items[0]).addEventListener('click', () => show(1))
  $$('.pick', demo).forEach((option) =>
    option.addEventListener('click', () => {
      show(2)
      message.textContent = message.dataset.reply.replace('{opcao}', option.textContent.trim())
    }),
  )
  $('.demo-back', demo).addEventListener('click', () => show(0))
  $('button', items[2]).addEventListener('click', () => show(0))
}

function reveals() {
  const observer = new IntersectionObserver(
    (entries) => {
      for (const { target, isIntersecting } of entries) {
        if (!isIntersecting) continue
        observer.unobserve(target)
        if (!reduced.matches && !(compact.matches && target.querySelector('.app-title')))
          target.animate(
            [
              { opacity: 0, transform: 'translateY(32px)' },
              { opacity: 1, transform: 'none' },
            ],
            { duration: 760, easing: 'cubic-bezier(.16,.75,.25,1)' },
          )
      }
    },
    { rootMargin: '0px 0px 0px 0px' },
  )
  $$('[data-rise]').forEach((el) => observer.observe(el))

  // O ponto laranja cai de cima e completa cada título: o mesmo ponto, seção por seção.
  const drops = new IntersectionObserver(
    (entries) => {
      for (const { target, isIntersecting } of entries) {
        if (!isIntersecting) continue
        drops.unobserve(target)
        if (reduced.matches) continue
        target.animate(
          [
            { top: '-46vh', opacity: 0, easing: 'cubic-bezier(.45,0,.9,.55)' },
            { opacity: 1, offset: 0.14 },
            { top: 0, offset: 0.6, easing: 'ease-out' },
            { top: '-.15em', offset: 0.77, easing: 'ease-in' },
            { top: 0 },
          ],
          { duration: 920, delay: 240, fill: 'backwards' },
        )
      }
    },
    { rootMargin: '0px 0px -14% 0px' },
  )
  $$('main h2 > i, .closing h2 > i').forEach((el) => drops.observe(el))
}

mobileNavigation(reduced)
navigation()
initOffers(reduced)
media()
gallery()
directory()
reveals()
if (slug) {
  if (slug === 'restaurantes') {
    import('./menu-ui.js').then(({ initMenu }) => initMenu())
    const trigger = $('[data-pizza]')
    const launch = async () => {
      const { openPizza } = await import('./pizza.js')
      openPizza(trigger)
    }
    trigger.addEventListener('click', launch)
    if (new URLSearchParams(location.search).get('demo') === 'pizza') launch()
  } else initShowcase(reduced)
  initLaunch(reduced)
  demonstration()
} else {
  initJourney(reduced)
  initRival(reduced)
  initDoubts(reduced)
  const onReveal = initSpace(reduced)
  initPrelude({ reduced, onReveal })
}
