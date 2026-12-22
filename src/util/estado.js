import { porSlug, endereco, doOficio } from '../dados/ramos.js'

// Quem está contando a história. Começa com um exemplo e vira o negócio do visitante
// assim que ele escreve o nome. Nada sai do aparelho: só entra na mensagem do WhatsApp.
const ouvintes = new Set()
export const estado = { nome: '', ramo: document.documentElement.dataset.ramo || 'beleza', plano: '' }
export function mudar(novo) {
  Object.assign(estado, novo)
  ouvintes.forEach((f) => f(estado))
}
export const ouvir = (f) => ouvintes.add(f)

export function atual() {
  const r = doOficio(porSlug(estado.ramo) || porSlug('servicos'), estado.nome)
  const nome = estado.nome || r.nome
  return { r, nome, endereco: endereco(nome) || 'seunegocio' }
}

export function mensagem({ nome, ramo, insta, plano }) {
  const r = doOficio(porSlug(ramo), nome)
  const partes = ['Pode mandar o link da minha prévia!']
  // "Barbearia do Zé, barbearia" seria repetir
  const liso = (t) => t.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase()
  const jaDiz = r && nome && liso(nome).includes(liso(r.dito).split(' ')[0].slice(0, 6))
  if (nome) partes.push(`Meu negócio é ${nome}${r && !jaDiz ? ', ' + r.dito : ''}.`)
  else if (r) partes.push(`Meu negócio é ${r.dito}.`)
  if (insta) partes.push(`Instagram: @${insta}.`)
  if (plano === 'mes') partes.push('Quero por mês.')
  if (plano === 'compra') partes.push('Quero que o site seja meu.')
  return partes.join(' ')
}
