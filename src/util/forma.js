// O "O" do logo. A curva nunca muda: 0,56 do lado menor, com alça de 0,6.
// Serve para letra, janela, zero e botão. Vale para deitado (w > h) e em pé (h > w).
const K = 0.6
const n = (v) => Math.round(v * 100) / 100

export function elo(x, y, w, h, abre = 0) {
  let rx = w >= h ? Math.min(w / 2, 0.56 * h) : w / 2
  let ry = w >= h ? h / 2 : Math.min(h / 2, 0.56 * w)
  // abre = 1 vira retangulo, para a janela cobrir a tela inteira
  rx *= 1 - abre
  ry *= 1 - abre
  const X = x + w
  const Y = y + h
  const i = rx * (1 - K)
  const j = ry * (1 - K)
  return (
    `M${n(x + rx)} ${n(y)}H${n(X - rx)}C${n(X - i)} ${n(y)} ${n(X)} ${n(y + j)} ${n(X)} ${n(y + ry)}` +
    `V${n(Y - ry)}C${n(X)} ${n(Y - j)} ${n(X - i)} ${n(Y)} ${n(X - rx)} ${n(Y)}` +
    `H${n(x + rx)}C${n(x + i)} ${n(Y)} ${n(x)} ${n(Y - j)} ${n(x)} ${n(Y - ry)}` +
    `V${n(y + ry)}C${n(x)} ${n(y + j)} ${n(x + i)} ${n(y)} ${n(x + rx)} ${n(y)}Z`
  )
}

// Anel fechado (letra O): contorno de fora e de dentro num caminho só, com fill-rule evenodd.
export const anel = (x, y, w, h, t) => elo(x, y, w, h) + elo(x + t, y + t, w - 2 * t, h - 2 * t)

// O como caractere dentro de um titulo. As medidas são em em, para acompanhar a letra.
export function letraO({ largura = 0.62, altura = 0.74, traco = 0.115, classe = '' } = {}) {
  const w = largura * 100
  const h = altura * 100
  return `<svg class="letra-o ${classe}" viewBox="0 0 ${w} ${h}" style="width:${largura}em;height:${altura}em" aria-hidden="true"><path fill="currentColor" fill-rule="evenodd" d="${anel(0, 0, w, h, traco * 100)}"/></svg>`
}

export const mistura = (a, b, p) => a + (b - a) * p
export const limita = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v))
