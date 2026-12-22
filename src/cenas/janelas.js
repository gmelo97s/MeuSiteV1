import { $, $$, largo } from '../util/motor.js'
import { telefone } from '../dados/precos.js'
import { adivinhar, endereco, porSlug } from '../dados/ramos.js'
import { estado, mudar, mensagem } from '../util/estado.js'

function preparar(d) {
  $$('[data-fechar]', d).forEach((b) => b.addEventListener('click', () => d.close()))
  d.addEventListener('click', (e) => e.target === d && d.close())
  d.addEventListener('close', () => document.documentElement.style.removeProperty('overflow'))
  return () => {
    document.documentElement.style.overflow = 'hidden'
    d.showModal()
  }
}

// Escrever o nome: daqui em diante a página conta a história desse negócio.
export function nomear(aoContar) {
  const d = $('.nomear')
  const abrir = preparar(d)
  const nome = $('#nomear-nome')
  const link = $('.nomear-link', d)
  const radios = $$('input[name=ramo]', d)
  const legenda = $('legend', d)
  const pergunta = legenda.textContent
  let tocou = false
  const marcar = (slug) => radios.forEach((r) => (r.checked = r.value === slug))
  const pedir = (falta) => {
    d.classList.toggle('falta-ramo', falta)
    legenda.textContent = falta ? 'Só falta escolher o ramo.' : pergunta
  }
  // nome comprido diminui a letra em vez de sumir pela borda
  const caber = () => {
    nome.style.fontSize = ''
    const cheio = parseFloat(getComputedStyle(nome).fontSize)
    if (nome.scrollWidth > nome.clientWidth) nome.style.fontSize = Math.max(cheio * 0.42, (cheio * nome.clientWidth) / nome.scrollWidth - 0.5) + 'px'
  }
  nome.addEventListener('input', () => {
    const e = endereco(nome.value)
    link.classList.toggle('ligado', Boolean(e))
    $('span', link).textContent = e
    if (!tocou) marcar(adivinhar(nome.value))
    if (radios.some((r) => r.checked)) pedir(false)
    caber()
  })
  radios.forEach((r) => r.addEventListener('change', () => ((tocou = true), pedir(false))))
  $('form', d).addEventListener('submit', (e) => {
    e.preventDefault()
    const escrito = nome.value.trim().replace(/\s+/g, ' ')
    if (!endereco(escrito)) return nome.focus()
    const r = radios.find((x) => x.checked)
    if (!r) {
      pedir(true)
      radios[0].focus()
      return
    }
    d.close()
    mudar({ nome: escrito, ramo: r.value })
    aoContar()
  })
  $$('[data-nomear]').forEach((a) =>
    a.addEventListener('click', (e) => {
      e.preventDefault()
      abrir()
      nome.focus()
      if (nome.value) nome.select()
      caber()
    }),
  )
}

export function pedido() {
  const d = $('.pedido')
  const abrir = preparar(d)
  const f = $('form', d)
  const balao = $('.pedido-balao', d)
  const enviar = $('a.botao', d)
  const arruma = (v) => v.trim().replace(/^(?:https?:\/\/)?(?:www\.)?instagram\.com\//i, '').replace(/^@/, '').replace(/[/?#].*$/, '')
  function monta() {
    const t = mensagem({ nome: f.nome.value.trim().replace(/\s+/g, ' '), ramo: f.ramo.value, insta: arruma(f.insta.value), plano: estado.plano })
    balao.textContent = t
    enviar.href = `https://wa.me/${telefone}?text=${encodeURIComponent(t)}`
  }
  f.addEventListener('input', monta)
  f.addEventListener('submit', (e) => {
    e.preventDefault()
    enviar.click()
  })
  $$('[data-pedido]').forEach((a) =>
    a.addEventListener('click', (e) => {
      if (e.metaKey || e.ctrlKey) return
      e.preventDefault()
      estado.plano = a.dataset.pedido || ''
      if (estado.nome && !f.nome.value) f.nome.value = estado.nome
      const fixo = document.documentElement.dataset.ramo
      if (!f.ramo.value && (estado.nome || fixo)) f.ramo.value = porSlug(estado.ramo) ? estado.ramo : ''
      monta()
      abrir()
      if (largo() && !f.nome.value) f.nome.focus()
    }),
  )
}
