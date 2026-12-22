import { gsap, ScrollTrigger, $, $$, largo, sobe, animado } from '../util/motor.js'
import { tocar, parar, emCena } from '../util/video.js'
import { projetos } from '../dados/projetos.js'

// Parede curva de telas, vista por dentro. Baseada na "Parede curva de telas" do banco de animações.
export function parede() {
  const sec = $('.projetos')
  const box = $('.parede', sec)
  const mundo = $('.parede-mundo', sec)
  const fichas = $$('.ficha li', sec)
  const base = $$('.tela-p', mundo)
  const n = projetos.length
  // repete as telas para dar a volta sem buraco
  const telas = [...base]
  for (let k = 1; k < 3; k++)
    base.forEach((b) => {
      const c = b.cloneNode(true)
      c.setAttribute('aria-hidden', 'true')
      $$('video', c).forEach((v) => v.removeAttribute('aria-label'))
      mundo.append(c)
      telas.push(c)
    })
  const T = telas.length
  const fundo = []
  let pos = 0
  let deriva = 0
  let visivel = false
  let medida
  let ativo = -1

  function medir() {
    const L = largo()
    const w = base[0].offsetWidth
    const passo = L ? 27 : 31
    medida = { L, w, passo, raio: ((w + (L ? 26 : 16)) / 2 / Math.tan((passo / 2) * (Math.PI / 180))) }
    fundo.splice(0).forEach((f) => f.el.remove())
    if (!L || !sec.classList.contains('perto')) return
    const lw = w * 0.62
    for (const lado of [-1, 1])
      for (let i = 0; i < 9; i++) {
        const el = document.createElement('div')
        el.className = 'tela-fundo'
        el.style.cssText = `width:${lw}px;height:${lw * 0.625}px`
        el.innerHTML = `<img src="/telas/${projetos[(i * 3 + (lado > 0 ? 1 : 2)) % n].id}-d-p.webp" alt="" style="width:100%;height:100%;object-fit:cover">`
        mundo.append(el)
        fundo.push({ el, i, lado, w: lw, h: lw * 0.625 })
      }
  }

  const volta = (x, t) => ((((x + t / 2) % t) + t) % t) - t / 2
  function pinta() {
    const { passo, raio, L } = medida
    telas.forEach((el, i) => {
      const d = volta(i - pos, T)
      const g = d * passo
      const some = Math.abs(g) > (L ? 82 : 66)
      el.style.visibility = some ? 'hidden' : ''
      if (some) return
      const r = (g * Math.PI) / 180
      const perto = Math.max(0, 1 - Math.abs(d))
      el.style.transform = `translate(-50%,-50%) translate3d(${(raio * Math.sin(r)).toFixed(1)}px,0,${(raio * (1 - Math.cos(r)) * 0.86 + perto * 34).toFixed(1)}px) rotateY(${(-g).toFixed(2)}deg)`
      el.style.setProperty('--escuro', (0.66 * (1 - perto * perto)).toFixed(3))
      el.style.zIndex = Math.round(perto * 10)
    })
    if (L)
      for (const f of fundo) {
        const p2 = passo * 0.66
        const d = volta(f.i - (pos * 0.8 + deriva) * f.lado * -1, 9)
        const g = d * p2
        const some = Math.abs(g) > 84
        f.el.style.visibility = some ? 'hidden' : ''
        if (some) continue
        const r = (g * Math.PI) / 180
        f.el.style.transform = `translate(-50%,-50%) translate3d(${(raio * Math.sin(r)).toFixed(1)}px,${f.lado * (medida.w * 0.3125 + f.h / 2 + 22)}px,${(raio * (1 - Math.cos(r)) * 0.86).toFixed(1)}px) rotateY(${(-g).toFixed(2)}deg)`
      }
  }

  function foco() {
    const i = ((Math.round(pos) % T) + T) % T
    if (i === ativo) return
    ativo = i
    fichas.forEach((f, k) => f.toggleAttribute('data-ativo', k === i % n))
    telas.forEach((t, k) => $$('video', t).forEach((v) => (k === i && visivel && v.offsetParent ? tocar(v) : parar(v))))
  }

  const v = { get p() { return pos }, set p(x) { pos = x; pinta(); foco() } }
  let espera
  const agenda = () => {
    clearTimeout(espera)
    espera = setTimeout(() => visivel && !arrasto && !document.hidden ? ir(Math.round(pos) + 1) : agenda(), 5200)
  }
  function ir(alvo, dur = 1.15) {
    gsap.to(v, { p: alvo, duration: dur, ease: 'power3.inOut', overwrite: true, onComplete: agenda })
  }

  let arrasto = null
  box.addEventListener('pointerdown', (e) => {
    if (e.button) return
    gsap.killTweensOf(v)
    clearTimeout(espera)
    arrasto = { x: e.clientX, y: e.clientY, p: pos, t: performance.now(), u: e.clientX, vel: 0, anda: false }
  })
  addEventListener('pointermove', (e) => {
    if (!arrasto) return
    const dx = e.clientX - arrasto.x
    if (!arrasto.anda && Math.abs(dx) > 6) {
      arrasto.anda = true
      try { box.setPointerCapture(e.pointerId) } catch (er) {}
    }
    if (!arrasto.anda) return
    arrasto.vel = 0.7 * arrasto.vel + 0.3 * (e.clientX - arrasto.u)
    arrasto.u = e.clientX
    v.p = arrasto.p - dx / (medida.w * (medida.L ? 0.92 : 0.88))
  })
  const solta = () => {
    if (!arrasto) return
    const { vel, anda } = arrasto
    arrasto = null
    if (!anda) return agenda()
    ir(Math.round(pos - (vel / medida.w) * 7), 0.75)
  }
  addEventListener('pointerup', solta)
  addEventListener('pointercancel', solta)
  box.addEventListener('dragstart', (e) => e.preventDefault())
  box.addEventListener('keydown', (e) => {
    const d = { ArrowRight: 1, ArrowLeft: -1 }[e.key]
    if (d) {
      e.preventDefault()
      ir(Math.round(pos) + d, 0.8)
    }
  })
  $$('.seta', sec).forEach((b) => b.addEventListener('click', () => ir(Math.round(pos) + Number(b.dataset.anda), 0.9)))

  // as capas das gravações só baixam quando a pessoa está chegando
  const chegando = new IntersectionObserver(([e]) => {
    if (!e.isIntersecting) return
    chegando.disconnect()
    sec.classList.add('perto')
    medir()
    pinta()
  }, { rootMargin: '140% 0px' })
  chegando.observe(sec)
  medir()
  pinta()
  let quadro
  const roda = () => {
    deriva += 0.0016
    pinta()
    quadro = requestAnimationFrame(roda)
  }
  emCena(box, () => {
    visivel = true
    ativo = -1
    foco()
    agenda()
    if (medida.L) quadro = requestAnimationFrame(roda)
  }, () => {
    visivel = false
    clearTimeout(espera)
    cancelAnimationFrame(quadro)
    telas.forEach((t) => $$('video', t).forEach(parar))
  })
  let larg = innerWidth
  addEventListener('resize', () => {
    if (innerWidth === larg) return
    larg = innerWidth
    medir()
    pinta()
  })

  sobe($('h2', sec))
  gsap.from(box, { opacity: 0, scale: 1.14, duration: 1.5, ease: 'power3.out', scrollTrigger: { trigger: box, start: 'top 72%', once: true } })
}

export function provas() {
  // quanto esta página levou, de verdade, para aparecer neste aparelho
  const el = $('.prova-tempo')
  const mostra = () => {
    const pintou = performance.getEntriesByName('first-contentful-paint')[0]
    const ms = pintou && pintou.startTime
    if (!ms || ms > 2950 || !el.hidden) return Boolean(ms)
    el.hidden = false
    const alvo = Math.max(0.1, ms / 1000)
    const num = $('[data-tempo]', el)
    const fmt = (x) => x.toFixed(1).replace('.', ',')
    num.textContent = fmt(alvo)
    if (!animado) return true
    const c = { x: 0 }
    gsap.to(c, { x: alvo, duration: 1.2, ease: 'power2.out', onUpdate: () => (num.textContent = fmt(c.x)), scrollTrigger: { trigger: el, start: 'top 80%', once: true } })
    return true
  }
  if (!mostra()) setTimeout(() => mostra() && animado && ScrollTrigger.refresh(), 1500)
  if (!animado) return
  const volta = $('.prova-volta')
  const [i1, i2] = $$('img', volta)
  gsap.timeline({ scrollTrigger: { trigger: volta, start: 'top 74%', once: true } })
    .from(i1, { y: 90, autoAlpha: 0, duration: 0.8, ease: 'power4.out' })
    .fromTo($$('path', volta), { strokeDasharray: 100, strokeDashoffset: 100 }, { strokeDashoffset: 0, duration: 0.55, stagger: 0.4, ease: 'power2.inOut' }, 0.45)
    .from(i2, { y: 90, autoAlpha: 0, duration: 0.8, ease: 'power4.out' }, 0.95)
  const end = $('.prova-endereco')
  gsap.timeline({ scrollTrigger: { trigger: end, start: 'top 74%', once: true } })
    .fromTo($('s', end), { '--risca': 0 }, { '--risca': 1, duration: 0.7, ease: 'power3.inOut' }, 0.2)
    .from($('em', end), { scale: 0.4, autoAlpha: 0, transformOrigin: '0 50%', duration: 0.8, ease: 'back.out(1.7)' }, 0.75)
}

export function comparar() {
  const sec = $('.comparar')
  const tela = $('.comparar-tela', sec)
  const faixa = $('input', sec)
  const video = $('video', sec)
  const c = { x: 50 }
  const pinta = () => tela.style.setProperty('--corte', c.x + '%')
  let mexeu = false
  faixa.addEventListener('input', () => {
    mexeu = true
    gsap.killTweensOf(c)
    c.x = Number(faixa.value)
    pinta()
  })
  if (!animado) return
  emCena(sec, () => tocar(video), () => parar(video))
  sobe($$('h2 > span', sec)[0])
  sobe($$('h2 > span', sec)[1], { delay: 0.25 })
  c.x = 100
  pinta()
  gsap.timeline({ scrollTrigger: { trigger: tela, start: 'top 58%', once: true }, onUpdate: () => !mexeu && (pinta(), (faixa.value = c.x)) })
    .to(c, { x: 8, duration: 1.7, ease: 'power3.inOut', delay: 0.35 })
    .to(c, { x: 50, duration: 1.2, ease: 'power3.inOut' }, '+=0.35')
  gsap.from($('.comparar-fone', sec), { y: 130, duration: 1.2, ease: 'power4.out', scrollTrigger: { trigger: sec, start: 'top 60%', once: true } })
}
