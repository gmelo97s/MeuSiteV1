import { porSlug, endereco } from '../dados/ramos.js'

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
  const r = porSlug(estado.ramo) || porSlug('servicos')
  const nome = estado.nome || r.nome
  return { r, nome, endereco: endereco(nome) || 'seunegocio' }
}

export function mensagem({ nome, ramo, insta, plano }) {
  const r = porSlug(ramo)
  const partes = ['Pode mandar o link da minha prévia!']
  if (nome) partes.push(`Meu negócio é ${nome}${r ? ', ' + r.dito : ''}.`)
  else if (r) partes.push(`Meu negócio é ${r.dito}.`)
  if (insta) partes.push(`Instagram: @${insta}.`)
  if (plano === 'mes') partes.push('Quero por mês.')
  if (plano === 'compra') partes.push('Quero que o site seja meu.')
  return partes.join(' ')
}
