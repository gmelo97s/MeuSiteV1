import { gsap, ScrollTrigger, $, $$, lugar, largo, palavras, toque } from '../util/motor.js'
import { elo, mistura, limita } from '../util/forma.js'
import { letras } from '../util/marca.js'
import { ouvir, atual, estado } from '../util/estado.js'
import { mini } from '../pagina/mini.js'
import { endereco, medidas, larguraNoO } from '../dados/ramos.js'

const TOTAL = 8.7
const FALA = 'Tem, mas não repara'

export function historia() {
  const sec = $('.historia')
  const palco = $('.palco', sec)
  const portal = $('.portal', sec)
  const anel = $('.anel', sec)
  const oficios = $('.oficios', sec)
  const vaga = $('.vaga', sec)
  const v = { abre: 1, mergulho: 0 }
  let R

  function medir() {
    const W = palco.offsetWidth
    const H = palco.offsetHeight
    const g = lugar(vaga, palco)
    const corpo = parseFloat(getComputedStyle(vaga).fontSize)
    // o O do logo da abertura, no centro da tela
    const l = letras({})
    const lw = Math.min(W * 0.64, 620)
    const e = lw / (l.largura + 2)
    const vis = innerHeight
    R = {
      W, H,
      vaga: g,
      traco: corpo * 0.088,
      logo: { x: (W - lw) / 2 + (l.xO + 1) * e, y: vis / 2 - 51 * e + e, w: l.wO * e, h: 100 * e, t: 14.3 * e },
    }
    const t = R.traco
    Object.assign(oficios.style, { left: g.x + t + 'px', top: g.y + t + 'px', width: g.w - 2 * t + 'px', height: g.h - 2 * t + 'px' })
    pinta()
  }

  function pinta() {
    if (!R) return
    const { abre: a, mergulho: m } = v
    const de = R.logo
    const ate = R.vaga
    let w = mistura(de.w, ate.w, a)
    let h = mistura(de.h, ate.h, a)
    let cx = mistura(de.x + de.w / 2, ate.x + ate.w / 2, a)
    let cy = mistura(de.y + de.h / 2, ate.y + ate.h / 2, a)
    let t = mistura(de.t, R.traco, a)
    if (m >= 0.999) {
      portal.style.clipPath = 'none'
      anel.style.visibility = 'hidden'
    } else {
      anel.style.visibility = ''
      // cresce em proporção, como quem chega perto, até a tela caber dentro do O
      const k = m * m * (3 - 2 * m)
      w *= Math.pow((R.W * 1.12) / w, k)
      h *= Math.pow((R.H * 1.12) / h, k)
      cx = mistura(cx, R.W / 2, k)
      cy = mistura(cy, R.H / 2, k)
      const q = limita((m - 0.55) / 0.45)
      const x = cx - w / 2
      const y = cy - h / 2
      // o vão do anel é um fio menor que a foto, para não sobrar luz entre os dois
      const f = t + limita(a * 4 - 1) * 1.5
      anel.style.clipPath = `path(evenodd, "${elo(x, y, w, h, q)}${elo(x + f, y + f, w - 2 * f, h - 2 * f, q)}")`
      portal.style.clipPath = `path("${elo(x + t, y + t, w - 2 * t, h - 2 * t, q)}")`
    }
    const w0 = ate.w - 2 * R.traco
    const h0 = ate.h - 2 * R.traco
    const s = Math.max((w - 2 * t) / w0, (h - 2 * t) / h0)
    const ox = cx - (ate.x + ate.w / 2) + (w0 * (1 - s)) / 2
    const oy = cy - (ate.y + ate.h / 2) + (h0 * (1 - s)) / 2
    oficios.style.transform = `translate(${ox.toFixed(1)}px,${oy.toFixed(1)}px) scale(${s.toFixed(4)})`
  }

  const troca = trocarOficios(oficios)
  const texto = escreverEndereco($('[data-elo]', sec), troca)

  // ---------- Celular: conteúdo do visitante ----------
  const telaMini = $('[data-mini]', sec)
  function preencher() {
    const { r, nome, endereco: end } = atual()
    const valores = {
      nome, capa: r.capa, endereco: end, cartao: r.cartao, nova: r.nova, cliente: r.cliente, quem: r.quem || 'Bia', tempo: r.tempo, apoio: r.apoio,
      pergunta: estado.nome && r.perguntaAberta ? r.perguntaAberta : r.pergunta,
    }
    $$('[data-t]').forEach((el) => {
      const x = valores[el.dataset.t]
      if (x == null) return
      if (el.tagName === 'IMG') {
        el.src = x
        el.style.objectPosition = r.foco
      } else el.textContent = x
    })
    telaMini.innerHTML = mini(r, nome)
  }

  // ---------- Linha do tempo guiada pela rolagem ----------
  const legenda = $('.legenda', sec)
  const pLegenda = palavras(legenda)
  const grupo = $('.grupo', sec)
  const balõesDoGrupo = $$('.grupo li', sec)
  const direta = $('.direta', sec)
  const campo = $('.escrevendo', sec)
  const escrita = $('.escrita', sec)
  const virada = $('.virada', sec)
  const fala = $('.fala', sec)
  const eco = document.createElement('span')
  eco.className = 'eco'
  eco.textContent = FALA
  eco.setAttribute('aria-hidden', 'true')
  virada.append(eco)
  const cartao = $('.cartao-link', sec)
  const envio = $('.envio-botao', sec)
  const portas = $('.portas', sec)
  const pPortas = palavras($('.portas h2', sec))
  const abas = $$('.abas button', sec)
  const lados = $$('.lado', sec)
  const raiz = document.documentElement
  let tl
  let portaAtual = ''

  const abaixo = (i) => balõesDoGrupo.slice(i).reduce((s, b) => s + b.offsetHeight + 8, 0)

  function porta(qual) {
    if (qual === portaAtual) return
    portaAtual = qual
    abas.forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.porta === qual)))
    lados.forEach((l) => l.classList.toggle('ativo', l.dataset.porta === qual))
  }

  // Volta ao estado natural. Os pontos de partida da linha do tempo são lidos dele.
  function desmontar() {
    if (!tl) return
    tl.scrollTrigger.kill()
    tl.revert()
    tl = null
    v.mergulho = 0
    gsap.set([legenda, grupo, balõesDoGrupo, '.conversa', direta, direta.children, virada, fala, fala.children, $('.risco', fala), cartao, envio, envio.children, portas, '.frase > span', '.fb', '.fm', '.convite', '.f1 > span', '.f3 > span', '.lado', '.aparelho', '.abas', '.noite', '.noite img', telaMini.querySelectorAll('.mini-nova, .mini-rolo, .mini-volta, .mini-dedo, .mini-botao, .mini-feito')], { clearProps: 'all' })
    gsap.set(pLegenda.concat(pPortas), { clearProps: 'transform' })
    gsap.set(oficios, { clearProps: 'opacity,visibility' })
  }

  function montar() {
    desmontar()
    medir()
    const nova = $('.mini-rolo', telaMini)
    const janela = $('.mini-nova', telaMini)
    const volta = $('.mini-volta', telaMini)
    const dedo = $('.mini-dedo', telaMini)
    const escolhido = $('[data-escolhido]', telaMini)
    const botao = $('.mini-botao', telaMini)
    const feito = $('.mini-feito', telaMini)
    const L = largo()
    const noDedo = (el) => {
      const p = lugar(el, telaMini)
      return { x: p.x + p.w * 0.55, y: p.y + p.h * 0.6 }
    }

    tl = gsap.timeline({
      defaults: { ease: 'none', duration: 0.3 },
      scrollTrigger: {
        trigger: sec, start: 'top top', end: 'bottom bottom', scrub: toque ? true : 0.45,
        onUpdate: (s) => (s.progress > 0.005 ? texto.pausar() : texto.seguir()),
      },
      onUpdate() {
        const t = tl.time()
        raiz.dataset.historia = t > 0.62 && t < 4.27 ? 'escuro' : 'claro'
        porta(t < 7.72 ? 'nova' : 'cliente')
        document.dispatchEvent(new Event('tema'))
        if (escolhido) escolhido.classList.toggle('marcada', t > 8.14)
      },
    })

    // 0 a 1: o O engole a tela
    tl.to(v, { mergulho: 1, duration: 0.98, onUpdate: pinta }, 0.02)
      .to('.f1 > span', { yPercent: -120, duration: 0.32, ease: 'power1.in' }, 0.04)
      .to('.fb', { x: () => -innerWidth * 0.6, duration: 0.5, ease: 'power2.in' }, 0.04)
      .to('.fm', { x: () => innerWidth * 0.6, duration: 0.5, ease: 'power2.in' }, 0.04)
      .to('.f3 > span', { yPercent: 130, duration: 0.32, ease: 'power1.in' }, 0.04)
      .to('.convite', { y: 60, autoAlpha: 0, duration: 0.24, ease: 'power1.in' }, 0.03)
      .to(oficios, { autoAlpha: 0, duration: 0.34 }, 0.34)
      .fromTo('.noite img', { scale: 1.34 }, { scale: 1, duration: 1.5, ease: 'power1.out' }, 0.05)
      .fromTo('.noite', { '--sombra': 0 }, { '--sombra': 1, duration: 0.5 }, 0.5)

    // 1 a 2,6: a indicação no grupo
    tl.set('.conversa', { visibility: 'visible' }, 0.8)
      .fromTo(pLegenda, { yPercent: 115 }, { yPercent: 0, duration: 0.3, ease: 'power3.out', stagger: 0.05 }, 0.84)
      .set(balõesDoGrupo, { transformOrigin: '0 100%' }, 0)
      .set(grupo, { y: () => abaixo(1) }, 0)
      .fromTo(balõesDoGrupo[0], { autoAlpha: 0, y: 40, scale: 0.9 }, { autoAlpha: 1, y: 0, scale: 1, ease: 'back.out(1.5)' }, 1.24)
      .to(grupo, { y: () => abaixo(2), ease: 'power2.out' }, 1.62)
      .fromTo(balõesDoGrupo[1], { autoAlpha: 0, y: 40, scale: 0.9 }, { autoAlpha: 1, y: 0, scale: 1, ease: 'back.out(1.5)' }, 1.66)
      .to(grupo, { y: 0, ease: 'power2.out' }, 2.04)
      .fromTo(balõesDoGrupo[2], { autoAlpha: 0, y: 40, scale: 0.9 }, { autoAlpha: 1, y: 0, scale: 1, ease: 'back.out(1.5)' }, 2.08)

    // 2,6 a 3,9: chega para você, e a resposta de sempre
    tl.to(pLegenda, { yPercent: -135, duration: 0.24, ease: 'power2.in', stagger: 0.02 }, 2.62)
      .to(legenda, { autoAlpha: 0, duration: 0.08 }, 2.86)
      .to(grupo, { y: () => -innerHeight * 0.16, autoAlpha: 0, duration: 0.3, ease: 'power2.in' }, 2.62)
      .fromTo('.direta-aviso', { autoAlpha: 0, y: 30 }, { autoAlpha: 1, y: 0, ease: 'power2.out' }, 2.92)
      .fromTo('.direta .balao', { autoAlpha: 0, y: 40, scale: 0.9, transformOrigin: '0 100%' }, { autoAlpha: 1, y: 0, scale: 1, ease: 'back.out(1.5)' }, 3.02)
      .fromTo(campo, { autoAlpha: 0, y: 40 }, { autoAlpha: 1, y: 0, ease: 'power2.out' }, 3.3)
      .fromTo({ n: 0 }, { n: 0 }, {
        n: FALA.length, duration: 0.52,
        onUpdate() { escrita.textContent = FALA.slice(0, Math.round(this.targets()[0].n)) },
      }, 3.46)

    // 3,9 a 4,4: o campo vira a tela inteira
    const c = lugar(campo, palco)
    const e = lugar(escrita, palco)
    Object.assign(eco.style, { left: e.x + 'px', top: e.y + 'px' })
    const corte = { a: 0 }
    const aplica = () => {
      const p = corte.a
      const i = (de) => (de * (1 - p)).toFixed(1) + 'px'
      virada.style.clipPath = p > 0.999 ? 'none' : `inset(${i(c.y)} ${i(R.W - c.x - c.w)} ${i(R.H - c.y - c.h)} ${i(c.x)} round ${i(c.h / 2)})`
    }
    tl.set(virada, { visibility: 'visible' }, 3.98)
      .fromTo(corte, { a: 0 }, { a: 1, duration: 0.42, ease: 'power2.inOut', onUpdate: aplica }, 3.98)
      .fromTo(eco, { autoAlpha: 1, y: 0 }, { autoAlpha: 0, y: -50, duration: 0.2, ease: 'power1.in' }, 4.02)
      .fromTo('.fala > span', { yPercent: 60, autoAlpha: 0 }, { yPercent: 0, autoAlpha: 1, duration: 0.26, stagger: 0.07, ease: 'power3.out' }, 4.1)

    // 4,55 a 5,3: o risco laranja e a frase que sobra
    const alto = L ? 0 : -innerHeight * 0.2
    tl.fromTo('.risco', { scaleX: 0, rotate: -1.6 }, { scaleX: 1, rotate: -1.6, duration: 0.38, ease: 'power2.inOut' }, 4.6)
      .fromTo('.f-nao', { clipPath: 'inset(-12% -6% -12% -6%)' }, { clipPath: 'inset(-12% -6% -12% 106%)', duration: 0.26, ease: 'power2.in' }, 5.1)
      .fromTo('.f-nao', { height: '0.88em' }, { height: '0em', duration: 0.26, ease: 'power3.inOut' }, 5.26)
      .fromTo(fala, { yPercent: -50, y: 0 }, { yPercent: -50, y: alto, duration: 0.3, ease: 'power2.inOut' }, 5.26)

    // 5,5 a 6,2: enviar
    const k = lugar(cartao, palco)
    const b = lugar(envio, palco)
    tl.fromTo(envio, { scale: 0, autoAlpha: 0 }, { scale: 1, autoAlpha: 1, duration: 0.2, ease: 'back.out(2)' }, 5.4)
      .to(envio, { scale: 0.82, duration: 0.07 }, 5.66)
      .to(envio, { scale: 1, duration: 0.1, ease: 'power2.out' }, 5.73)
      .to(envio.firstElementChild, { x: 60, y: -60, autoAlpha: 0, duration: 0.12 }, 5.7)
      .fromTo(cartao, { x: () => b.x + b.w / 2 - k.x - k.w / 2, y: () => b.y + b.h / 2 - k.y - k.h / 2, scale: 0.1, autoAlpha: 0 }, { x: 0, y: 0, scale: 1, autoAlpha: 1, duration: 0.36, ease: 'power3.out' }, 5.74)
      .to(envio, { scale: 0, autoAlpha: 0, duration: 0.14 }, 5.94)

    // 6,3 a 6,9: o cartão abre e o celular entra no lugar do O
    tl.to(cartao, { scale: 0.96, duration: 0.07 }, 6.3)
      .to(cartao, { scale: L ? 1.5 : 1.35, autoAlpha: 0, duration: 0.26, ease: 'power2.in' }, 6.38)
      .to('.fala > span', { yPercent: -70, autoAlpha: 0, duration: 0.24, stagger: 0.04, ease: 'power2.in' }, 6.36)
      .set(portas, { visibility: 'visible' }, 6.4)
      .fromTo('.aparelho', { yPercent: 22, scale: 0.72, autoAlpha: 0 }, { yPercent: 0, scale: 1, autoAlpha: 1, duration: 0.42, ease: 'power3.out' }, 6.5)
      .fromTo(pPortas, { yPercent: 115 }, { yPercent: 0, duration: 0.3, stagger: 0.03, ease: 'power3.out' }, 6.56)
      .fromTo('.abas', { autoAlpha: 0, y: 24 }, { autoAlpha: 1, y: 0, ease: 'power2.out' }, 6.72)
      .fromTo('.lado-c', { x: () => -innerWidth * 0.42 }, { x: 0, duration: 0.44, ease: 'power3.out' }, 6.56)
      .fromTo('.lado-d', { x: () => innerWidth * 0.42 }, { x: 0, duration: 0.44, ease: 'power3.out' }, 6.56)

    // 7 a 7,7: primeira vez
    tl.fromTo(nova, { y: 0 }, { y: () => -(nova.offsetHeight - janela.offsetHeight), duration: 0.72, ease: 'power1.inOut' }, 6.98)
      .to(janela, { xPercent: -28, duration: 0.24, ease: 'power2.inOut' }, 7.74)
      .fromTo(volta, { xPercent: 100, x: 0 }, { xPercent: 0, x: 0, duration: 0.24, ease: 'power2.inOut' }, 7.74)
      .fromTo(dedo, { autoAlpha: 0, x: () => telaMini.offsetWidth * 0.8, y: () => telaMini.offsetHeight * 0.95, scale: 1 }, { autoAlpha: 1, x: () => noDedo(escolhido).x, y: () => noDedo(escolhido).y, duration: 0.14, ease: 'power2.out' }, 8.0)
      .to(dedo, { scale: 0.66, duration: 0.03, yoyo: true, repeat: 1 }, 8.13)
      .to(dedo, { x: () => noDedo(botao).x, y: () => noDedo(botao).y, duration: 0.1, ease: 'power2.inOut' }, 8.2)
      .to(dedo, { scale: 0.66, duration: 0.03, yoyo: true, repeat: 1 }, 8.3)
      .to(botao, { scale: 0.95, duration: 0.03, yoyo: true, repeat: 1 }, 8.3)
      .to(dedo, { autoAlpha: 0, duration: 0.06 }, 8.37)
      .fromTo(feito, { yPercent: 102, y: 0 }, { yPercent: 0, y: 0, duration: 0.18, ease: 'power3.out' }, 8.38)
      .to({}, { duration: 0.001 }, TOTAL)
    pinta()
    aplica()
    // mede só esta linha do tempo e vai direto para o ponto em que a rolagem está
    const guia = tl.scrollTrigger
    guia.refresh()
    guia.update()
    const atraso = guia.getTween && guia.getTween()
    if (atraso) atraso.progress(1)
  }

  // o HTML já chega com o primeiro exemplo escrito
  medir()
  ouvir(() => {
    const ligada = Boolean(tl)
    desmontar()
    preencher()
    if (ligada) montar()
    else medir()
    // antes da abertura, por link, o nome já entra pronto. Depois, ele se escreve na frente da pessoa.
    if (estado.nome) texto.fixar(endereco(estado.nome), !ligada)
  })

  let larg = innerWidth
  let alt = innerHeight
  addEventListener('resize', () => {
    // a barra do navegador do celular muda só a altura: não remonta por isso
    if (innerWidth === larg && Math.abs(innerHeight - alt) < 160) return
    larg = innerWidth
    alt = innerHeight
    if (tl) montar()
    else medir()
  })

  const irPara = (t) => sec.offsetTop + ((sec.offsetHeight - innerHeight) * t) / TOTAL
  abas.forEach((b) => b.addEventListener('click', () => window.scrollTo({ top: irPara(b.dataset.porta === 'nova' ? 7.02 : 8.62), behavior: 'smooth' })))

  return { v, pinta, medir, montar, desmontar, irPara, texto, troca }
}

// ---------- Quem aparece dentro do O ----------
function trocarOficios(caixa) {
  const lista = JSON.parse(caixa.dataset.lista)
  const base = document.createElement('div')
  const imagem = (o) => {
    const i = new Image()
    if (medidas(o.foto)) {
      i.sizes = larguraNoO
      i.srcset = medidas(o.foto)
    }
    i.src = o.foto
    i.alt = ''
    i.style.objectPosition = o.foco
    return i
  }
  base.append(imagem(lista[0]))
  caixa.append(base)
  let n = 0
  const N = 5
  function para(o) {
    const nova = imagem(o)
    const pronta = nova.decode ? nova.decode().catch(() => {}) : Promise.resolve()
    return pronta.then(() => {
      const camada = document.createElement('div')
      const faixas = []
      for (let k = 0; k < N; k++) {
        const f = document.createElement('div')
        f.className = 'faixa'
        f.style.top = (k * 100) / N + '%'
        f.style.height = 100 / N + 0.4 + '%'
        const im = imagem(o)
        Object.assign(im.style, { position: 'absolute', left: 0, width: '100%', height: N * (100 / (1 + 0.004 * N)) + '%', top: -k * (100 / (1 + 0.004 * N)) + '%', objectFit: 'cover' })
        f.append(im)
        camada.append(f)
        faixas.push(f)
      }
      caixa.append(camada)
      gsap.fromTo(faixas, { xPercent: (k) => (k % 2 ? 102 : -102) }, {
        xPercent: 0, duration: 0.85, ease: 'expo.inOut', stagger: 0.06,
        onComplete() {
          base.replaceChildren(nova)
          camada.remove()
        },
      })
    })
  }
  return {
    lista,
    proximo() {
      n = (n + 1) % lista.length
      para(lista[n])
      return lista[n]
    },
    para,
    pronta: (o) => base.replaceChildren(imagem(o)),
    adiante() {
      imagem(lista[(n + 1) % lista.length])
    },
  }
}

// ---------- O endereço que se escreve sozinho, junto com a foto ----------
function escreverEndereco(el, troca) {
  let parado = false
  let fixo = false
  let vivo = 0
  const espera = (ms) => new Promise((ok) => setTimeout(ok, ms))
  async function digitar(alvo, meu) {
    el.classList.add('escrevendo-se')
    while (el.textContent && !alvo.startsWith(el.textContent)) {
      if (meu !== vivo) return
      el.textContent = el.textContent.slice(0, -1)
      await espera(26)
    }
    while (el.textContent.length < alvo.length) {
      if (meu !== vivo) return
      el.textContent = alvo.slice(0, el.textContent.length + 1)
      await espera(58)
    }
    el.classList.remove('escrevendo-se')
  }
  async function rodar() {
    const meu = ++vivo
    while (meu === vivo && !fixo) {
      await espera(2300)
      if (meu !== vivo || fixo) return
      if (parado || document.hidden) continue
      troca.adiante()
      await espera(200)
      if (meu !== vivo || fixo || parado) continue
      await digitar(endereco(troca.proximo().nome), meu)
    }
  }
  return {
    comecar: rodar,
    pausar: () => (parado = true),
    seguir: () => (parado = false),
    fixar(alvo, ja) {
      fixo = true
      const { r } = atual()
      const o = { foto: r.capa, foco: r.foco }
      if (ja) {
        vivo++
        el.textContent = alvo
        troca.pronta(o)
      } else {
        digitar(alvo, ++vivo)
        troca.para(o)
      }
    },
  }
}
