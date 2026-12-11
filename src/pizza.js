import qrcode from 'qrcode-generator'
import { icon } from './brand.js'
import './pizza.css'

const orbit = '15deg 46deg 89%'
const cube =
  '<svg class="icon" viewBox="0 0 24 24" aria-hidden="true"><path d="m12 2 9 5v10l-9 5-9-5V7zm0 20V12M3 7l9 5 9-5M7.5 4.5l9 5"/></svg>'
const spin =
  '<svg class="icon" viewBox="0 0 24 24" aria-hidden="true"><path d="M10 17c-5-.5-8-2.5-8-5s4.5-5 10-5 10 2 10 5-3.5 4.7-8 5m3-4-3.5 4 4 3"/></svg>'
const minus = '<svg class="icon" viewBox="0 0 24 24" aria-hidden="true"><path d="M3 12h18"/></svg>'

function layout() {
  return `<div class="pizza-sheet">
    <button type="button" class="pizza-close" aria-label="Fechar visualização" autofocus>${icon('close')}</button>
    <div class="pizza-info">
      <p class="pizza-tag">${cube} Brasa <span>/</span> Cardápio 3D</p>
      <h2 id="pizza-title">Margherita</h2>
      <p>30 cm <span>·</span> Serve duas pessoas</p>
    </div>
    <div class="pizza-stage">
      <div class="pizza-model">
        <img width="1200" height="900" src="/art/pizza.webp" alt="Pizza Margherita com muçarela, tomate e manjericão fresco">
      </div>
      <div class="pizza-tools" hidden>
        <button type="button" data-spin aria-label="Giro automático">${spin}</button>
        <button type="button" data-out aria-label="Afastar">${minus}</button>
        <button type="button" data-in aria-label="Aproximar">${icon('plus')}</button>
        <button type="button" data-reset aria-label="Restaurar vista inicial">${icon('expand')}</button>
      </div>
      <p class="pizza-hint" role="status">Carregando a pizza em 3D…</p>
    </div>
    <div class="pizza-ar" aria-live="polite">
      <button type="button" class="pizza-place" hidden>${cube} Ver na minha mesa</button>
      <div class="pizza-qr" hidden></div>
      <p></p>
    </div>
  </div>`
}

function showQR(container) {
  // No account details, tracking parameters or search terms in the code.
  const code = qrcode(0, 'M')
  code.addData(new URL('/restaurantes/?demo=pizza', location.origin).href)
  code.make()
  container.innerHTML = code.createSvgTag({ scalable: true, title: 'Abrir a pizza no celular' })
  container.hidden = false
}

export function openPizza(triggerElement) {
  if (document.querySelector('dialog.pizza[open]')) return
  const dialog = document.createElement('dialog')
  dialog.className = 'pizza'
  dialog.setAttribute('aria-labelledby', 'pizza-title')
  dialog.innerHTML = layout()
  const get = (selector) => dialog.querySelector(selector)
  const stage = get('.pizza-model')
  const hint = get('.pizza-hint')
  const tools = get('.pizza-tools')
  const place = get('.pizza-place')
  const help = get('.pizza-ar p')
  const qr = get('.pizza-qr')
  const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)')
  const desktop = matchMedia('(min-width: 761px) and (pointer: fine)').matches

  document.body.append(dialog)
  dialog.showModal()
  get('.pizza-close').onclick = () => dialog.close()
  dialog.addEventListener('click', (event) => {
    if (event.target === dialog) dialog.close()
  })
  dialog.addEventListener('close', () => {
    dialog.remove()
    const url = new URL(location.href)
    if (url.searchParams.get('demo') === 'pizza') {
      url.searchParams.delete('demo')
      history.replaceState(history.state, '', url)
      triggerElement?.scrollIntoView({ block: 'center', behavior: 'instant' })
    }
    triggerElement?.focus({ preventScroll: true })
  })

  if (desktop) {
    showQR(qr)
    help.textContent =
      'Aponte a câmera de um celular compatível para o QR Code e veja a pizza na sua mesa em tamanho real.'
  }

  function unavailable() {
    stage.querySelector('model-viewer')?.remove()
    get('.pizza-model img').hidden = false
    place.hidden = tools.hidden = true
    hint.textContent = 'O modelo 3D não abriu. Mostrando a foto da pizza.'
    if (!desktop)
      help.textContent =
        'Tente de novo no Safari do iPhone ou no Chrome do Android com suporte à realidade aumentada.'
  }

  async function load() {
    if (!customElements.get('model-viewer')) {
      const gl = document.createElement('canvas').getContext('webgl2')
      if (!gl) return unavailable()
      gl.getExtension('WEBGL_lose_context')?.loseContext()
    }
    // The renderer and model are only requested after opening this dialog.
    await import('@google/model-viewer')
    if (!dialog.open) return
    // Keep the crust and toppings crisp even while the viewer rotates.
    customElements.get('model-viewer').minimumRenderScale = Math.min(1, 1.25 / devicePixelRatio)
    stage.insertAdjacentHTML(
      'beforeend',
      `<model-viewer
        alt="Pizza Margherita de 30 cm com muçarela, tomate e manjericão"
        camera-controls touch-action="none" interaction-prompt="none"
        disable-pan disable-tap camera-orbit="${orbit}" camera-target="0m -0.004m 0m"
        min-camera-orbit="auto 5deg 60%" max-camera-orbit="auto 72deg 110%"
        min-field-of-view="18deg" shadow-intensity="0.8" exposure="0.8"
        rotation-per-second="10deg" auto-rotate-delay="0"
        loading="eager" ar ar-scale="fixed" ar-modes="webxr scene-viewer quick-look">
        <span slot="ar-button" hidden></span>
        <span slot="progress-bar" hidden></span>
      </model-viewer>`,
    )
    const viewer = get('model-viewer')
    viewer.a11y = {
      'interaction-prompt': 'Arraste ou use as setas para girar.',
      front: 'Vista frontal',
      back: 'Vista traseira',
      left: 'Lado esquerdo',
      right: 'Lado direito',
      'upper-front': 'Vista superior frontal',
      'upper-back': 'Vista superior traseira',
      'upper-left': 'Vista superior à esquerda',
      'upper-right': 'Vista superior à direita',
    }
    const rotate = get('[data-spin]')
    function setSpin(enabled) {
      viewer.autoRotate = enabled
      rotate.setAttribute('aria-pressed', String(enabled))
      rotate.title = enabled ? 'Pausar o giro' : 'Girar a pizza'
    }
    function arUnavailable() {
      place.hidden = true
      help.textContent =
        'Realidade aumentada indisponível aqui. Use o Safari no iPhone ou o Chrome no Android em um aparelho compatível.'
    }
    viewer.addEventListener(
      'load',
      () => {
        get('.pizza-model img').hidden = true
        tools.hidden = false
        hint.textContent = 'Arraste para girar. Use + e − para o zoom.'
        setSpin(!reducedMotion.matches)
        if (viewer.canActivateAR) {
          qr.hidden = true
          place.hidden = false
          help.textContent = 'Aponte a câmera para uma mesa bem iluminada. A pizza aparece em tamanho real.'
        } else if (!desktop) arUnavailable()
      },
      { once: true },
    )
    viewer.addEventListener('error', unavailable, { once: true })
    viewer.addEventListener('ar-status', ({ detail }) => {
      if (detail.status === 'failed') arUnavailable()
    })
    viewer.addEventListener('camera-change', ({ detail }) => {
      if (detail.source === 'user-interaction' && viewer.autoRotate) setSpin(false)
    })
    place.onclick = () => {
      setSpin(false)
      viewer.activateAR().catch(arUnavailable)
    }
    rotate.onclick = () => setSpin(!viewer.autoRotate)
    get('[data-in]').onclick = () => viewer.zoom(2)
    get('[data-out]').onclick = () => viewer.zoom(-2)
    get('[data-reset]').onclick = () => {
      setSpin(false)
      viewer.resetTurntableRotation()
      viewer.cameraOrbit = orbit
      viewer.fieldOfView = 'auto'
      viewer.jumpCameraToGoal()
    }
    // The GLB contains the mesh and its texture. Quick Look's USDZ is generated locally.
    viewer.src = '/models/margherita.glb'
  }
  load().catch(unavailable)
}
