import { depth } from './depth.js'
export function initJourney(reduced) {
  const scene = document.getElementById('pedido')
  const select = scene.querySelector('select')
  const reply = scene.querySelector('.order-reply')
  const link = scene.querySelector('.order-more')
  const notice = scene.querySelector('.order-notice')
  const cover = scene.querySelector('.order-cover')
  const samples = [...scene.querySelectorAll('[data-example]')]
  const shop = samples.find((el) => el.dataset.example === 'lojas')
  const bagColors = [...shop.querySelectorAll('input')]
  const items = document.querySelector('.item-page')
  const swatches = [...items.querySelectorAll('input')]
  const photos = [...items.querySelectorAll('img')]

  function showColor(i) {
    swatches[i].checked = bagColors[i].checked = true
    items.querySelector('[data-finish]').textContent = swatches[i].getAttribute('aria-label')
    photos.forEach((photo, j) => (photo.hidden = i !== j))
  }

  function update(animate = true) {
    const slug = select.value
    const option = select.selectedOptions[0]
    const active = samples.find((el) => el.dataset.example === slug)
    for (const el of samples) el.hidden = el !== active

    const chosen = active.querySelector(':checked')
    if (active === shop) showColor(bagColors.indexOf(chosen))
    const asset =
      active === shop ? photos[bagColors.indexOf(chosen)].getAttribute('src') : '/art/' + slug + '.webp'
    if (cover.getAttribute('src') !== asset) {
      cover.src = scene.querySelector('.sector-control img').src = asset
    }
    scene.style.setProperty('--glow', option.dataset.color)
    link.href = '/' + slug + (slug === 'restaurantes' ? '/#cardapio' : '/')
    link.querySelector('span').textContent =
      slug === 'restaurantes' ? 'Testar o cardápio 3D' : 'Ver sites para ' + option.textContent.toLowerCase()
    const value = document.createElement('strong')
    value.textContent = chosen.value
    reply.replaceChildren(active.dataset.start, value, active.dataset.end)
    if (animate && !reduced.matches) {
      notice.getAnimations().forEach((a) => a.cancel())
      notice.animate(
        [
          { transform: 'translateY(14px) scale(.97)', opacity: 0.55 },
          { transform: 'translateY(-3px) scale(1.01)', offset: 0.68 },
          { transform: 'none', opacity: 1 },
        ],
        { duration: 420, easing: 'cubic-bezier(.25,.63,.23,1)' },
      )
    }
  }

  function fromStore() {
    select.value = 'lojas'
    showColor(swatches.findIndex((s) => s.checked))
    update(false)
  }

  items.addEventListener('change', fromStore)
  items.querySelector('.item-next').addEventListener('click', fromStore)
  scene.addEventListener('change', () => update())
  depth(reduced, {
    '.night': (set, s, x, y, small) => {
      set('drift', s * 3.8 - y * 0.5, '%')
      set('city-x', x * 1.4, '%')
    },
    '.storefront': (set, s, x) => {
      set('post-y', s * 60)
      set('post-turn', s * 24 + x * 6, 'deg')
      set('pane-y', -s * 43)
      set('pane-turn', -s * 14 - x * 2, 'deg')
    },
    '.order': (set, s, x, y) => {
      set('device-y', -s * 48)
      set('device-turn', 9 + s * 29 - x * 15, 'deg')
      set('notice-z', 22 + x * 13)
      set('orbit-tilt', -23 + s * 40 + y * 12, 'deg')
    },
  })
  update(false)
  window.addEventListener('pageshow', () => update(false))
}
