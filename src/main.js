import { initOffers } from './offers-ui.js'
import { findSegment } from './search.js'
import { initBrief } from './brief.js'
import { phone } from './brand.js'

const $ = (selector, parent = document) => parent.querySelector(selector)
const $$ = (selector, parent = document) => [...parent.querySelectorAll(selector)]
const reduced = window.matchMedia('(prefers-reduced-motion: reduce)')
const wide = window.matchMedia('(min-width: 981px)')
const { campaign: slug, label } = $('main').dataset
const clamp = (value, min = 0, max = 1) => Math.min(max, Math.max(min, value))

const openBrief = initBrief({ phone, campaign: slug ? { slug, label } : null })
$$('[data-brief]').forEach((button) => button.addEventListener('click', openBrief))

// Topo: fundo ao rolar, some ao descer e volta ao subir.
function header() {
  const top = $('.top')
  const menu = $('#menu')
  const nav = $('#nav')
  const drop = $('.drop')
  const dock = $('.dock')
  let last = scrollY
  function toggle(open) {
    menu.setAttribute('aria-expanded', String(open))
    menu.setAttribute('aria-label', open ? 'Fechar menu' : 'Abrir menu')
    nav.classList.toggle('visible', open)
    document.documentElement.style.overflow = open ? 'hidden' : ''
    if (!open) drop.open = false
  }
  menu.addEventListener('click', () => toggle(!nav.classList.contains('visible')))
  nav.addEventListener('click', (e) => {
    if (e.target.closest('a')) toggle(false)
  })
  document.addEventListener('click', (e) => {
    if (!drop.contains(e.target)) drop.open = false
  })
  document.addEventListener('keydown', (e) => {
    if (e.key !== 'Escape') return
    if (nav.classList.contains('visible')) {
      toggle(false)
      menu.focus()
    } else drop.open = false
  })
  wide.addEventListener('change', () => toggle(false))
  function onScroll() {
    const y = scrollY
    top.classList.toggle('scrolled', y > 20)
    top.classList.toggle('hide', y > last && y > 400 && !nav.classList.contains('visible') && !drop.open)
    dock.classList.toggle('show', y > innerHeight * 0.7)
    last = y
  }
  addEventListener('scroll', onScroll, { passive: true })
  onScroll()
}

// Entradas ao rolar.
function reveals() {
  const observer = new IntersectionObserver(
    (entries) => {
      for (const entry of entries) {
        if (!entry.isIntersecting) continue
        entry.target.classList.add('in')
        observer.unobserve(entry.target)
      }
    },
    { rootMargin: '0px 0px -8% 0px', threshold: 0.08 },
  )
  $$('[data-reveal], [data-rise]').forEach((el) => observer.observe(el))
}

// Movimento ligado à rolagem: um único laço para todas as cenas.
function scenes() {
  const story = $('.story')
  const concepts = $('.concepts')
  const track = concepts && $('.concepts-track', concepts)
  const viewport = concepts && $('.concepts-viewport', concepts)
  const photo = $('.page-photo img')
  const ring = $('.ring-stage')
  let frame = 0
  let distance = 0

  function measure() {
    if (!concepts) return
    const pin = wide.matches && !reduced.matches
    concepts.classList.toggle('pinned', pin)
    track.style.transform = ''
    distance = pin ? Math.max(0, track.scrollWidth - viewport.clientWidth) : 0
    concepts.style.height = pin ? `calc(100svh + ${distance}px)` : ''
    paint()
  }
  function progress(el) {
    const { top, height } = el.getBoundingClientRect()
    return clamp(-top / Math.max(1, height - innerHeight))
  }
  function paint() {
    frame = 0
    if (story) {
      const p = progress(story)
      story.style.setProperty('--p', p.toFixed(3))
      story.dataset.stage = p < 0.3 ? 0 : p < 0.64 ? 1 : 2
    }
    if (concepts) {
      if (distance) {
        const p = progress(concepts)
        track.style.transform = `translate3d(${(-p * distance).toFixed(1)}px,0,0)`
        concepts.style.setProperty('--p', Math.max(0.1, p).toFixed(3))
      } else {
        const max = track.scrollWidth - track.clientWidth
        concepts.style.setProperty('--p', max > 0 ? Math.max(0.1, track.scrollLeft / max).toFixed(3) : 1)
      }
    }
    if (photo && !reduced.matches) photo.style.setProperty('--shift', Math.min(scrollY, 900) * 0.12)
  }
  const schedule = () => frame || (frame = requestAnimationFrame(paint))
  addEventListener('scroll', schedule, { passive: true })
  addEventListener('resize', measure)
  reduced.addEventListener('change', measure)
  wide.addEventListener('change', measure)
  track?.addEventListener('scroll', schedule, { passive: true })
  measure()
  paint()

  if (story) {
    new IntersectionObserver(([entry]) => story.classList.toggle('in-view', entry.isIntersecting), {
      threshold: 0.2,
    }).observe(story)
  }
  // O anel de telas acompanha o ponteiro.
  if (ring && matchMedia('(pointer: fine)').matches) {
    let tx = 0,
      ty = 0,
      gx = 0,
      gy = 0,
      raf = 0
    const ease = () => {
      tx += (gx - tx) * 0.08
      ty += (gy - ty) * 0.08
      ring.style.setProperty('--tx', tx.toFixed(2) + 'deg')
      ring.style.setProperty('--ty', ty.toFixed(2) + 'deg')
      raf = Math.abs(gx - tx) + Math.abs(gy - ty) > 0.05 ? requestAnimationFrame(ease) : 0
    }
    addEventListener(
      'pointermove',
      (e) => {
        if (reduced.matches) return
        gx = (e.clientX / innerWidth - 0.5) * 30
        gy = (e.clientY / innerHeight - 0.5) * -10
        if (!raf) raf = requestAnimationFrame(ease)
      },
      { passive: true },
    )
  }
}

// Demonstração: a mensagem muda conforme a opção escolhida.
function demo() {
  const ping = $('.demo-ping')
  if (!ping) return
  const text = $('p', ping)
  $$('.demo-options input').forEach((input) =>
    input.addEventListener('change', () => {
      text.textContent = ping.dataset.template.replace('{opcao}', input.value.toLowerCase())
      ping.classList.remove('pop')
      void ping.offsetWidth
      ping.classList.add('pop')
    }),
  )
}

// Busca de segmento: destaca o card e leva até a página.
function finder() {
  const form = $('.finder')
  const input = $('input', form)
  const go = $('.finder-go', form)
  const grid = $('.segment-grid')
  const cards = $$('.segment', grid)
  function search() {
    const match = cards.find((card) => card.dataset.slug === findSegment(input.value))
    grid.classList.toggle('searching', Boolean(match))
    cards.forEach((card) => card.classList.toggle('match', card === match))
    go.hidden = !match
    if (match) go.href = match.getAttribute('href')
  }
  input.addEventListener('input', search)
  form.addEventListener('submit', (e) => {
    e.preventDefault()
    if (!go.hidden) location.href = go.href
  })
}

header()
reveals()
scenes()
demo()
finder()
initOffers(reduced)
