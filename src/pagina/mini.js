// O site do visitante dentro do celular. Mesma função no servidor e no navegador,
// para trocar de nome e de ramo sem recarregar.
import { icone } from '../util/marca.js'

export const seguro = (t) =>
  String(t == null ? '' : t).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c])

const mapa = `<svg viewBox="0 0 300 150" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
  <rect width="300" height="150" fill="var(--s-tinta)" opacity=".07"/>
  <g stroke="var(--s-tinta)" stroke-opacity=".16" stroke-width="9" fill="none"><path d="M-10 48 120 30 310 74M40-10 78 160M150-10 176 160M236-10 250 160M-10 112 310 128"/></g>
  <path d="M176 84c0 14-20 34-20 34s-20-20-20-34a20 20 0 0 1 40 0Z" fill="var(--s-acento)"/><circle cx="156" cy="83" r="7.5" fill="var(--s-fundo)"/></svg>`

export function mini(r, nome) {
  const [fundo, tinta, acento, sobre] = r.cor
  const [oQue, valor, quando, botao, feito, foto = r.fotos[0]] = r.volta
  return `<div class="mini" style="--s-fundo:${fundo};--s-tinta:${tinta};--s-acento:${acento};--s-sobre:${sobre}">
    <div class="mini-nova">
      <div class="mini-rolo">
        <div class="mini-capa"><img src="${r.capa}" style="object-position:${r.foco}" alt="" width="900" height="1350" decoding="async"><strong>${seguro(nome)}</strong><em>Chamar no WhatsApp</em></div>
        <h4>${r.titulos[0]}</h4>
        <div class="mini-fotos">${r.fotos.map((f) => `<img src="${f}" alt="" width="414" height="414" loading="lazy" decoding="async">`).join('')}</div>
        <h4>${r.titulos[1]}</h4>
        <dl>${r.valores.map(([a, b]) => `<div><dt>${a}</dt><dd>${b}</dd></div>`).join('')}</dl>
        <div class="mini-mapa">${mapa}<span>${r.onde}</span></div>
      </div>
    </div>
    <div class="mini-volta">
      <p>Oi de novo,<br>${r.quem || 'Bia'}.</p>
      <div class="mini-ultimo"><img src="${foto}" alt="" width="414" height="414" loading="lazy" decoding="async"><b>${oQue}</b><span>${valor}</span></div>
      <div class="mini-horas">${quando.map((q, i) => `<span${i === 1 ? ' data-escolhido' : ''}>${q}</span>`).join('')}</div>
      <em class="mini-botao">${botao}</em>
      <div class="mini-feito"><i>${icone.certo}</i><b>${feito}</b></div>
    </div>
    <i class="mini-dedo"></i>
  </div>`
}
