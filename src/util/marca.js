// Geometria do logo da Codem. Gerada a partir da identidade visual: altura das letras = 100,
// contornos fechados, um nó por quadrante.
var H = 100
var NORMAL = { a: 56, k: 0.6, ki: 0.61, h: 13.8, v: 14.8, braco: 90, reta: 40, e: 127, meio: 112, m: 152, vertice: 55, vaos: [46, 46, 60, 55] }
var PEQUENO = { a: 56, k: 0.6, ki: 0.62, h: 18, v: 19, braco: 90, reta: 40, e: 124, meio: 110, m: 150, vertice: 50, vaos: [42, 42, 52, 48] }

function n(x) { return String(Math.round(x * 100) / 100) }
function p(x, y) { return n(x) + ' ' + n(y) }

// Curva de fora: do topo a base pelo lado s (+1 direita, -1 esquerda)
function fora(g, x, s, y, alt) {
  var b = alt / 2, a = g.a * s * (alt / H), k = g.k
  return 'C' + p(x + a * k, y) + ' ' + p(x + a, y + b - b * k) + ' ' + p(x + a, y + b) +
    'C' + p(x + a, y + b + b * k) + ' ' + p(x + a * k, y + alt) + ' ' + p(x, y + alt)
}
// Curva de dentro: da base ao topo pelo mesmo lado
function dentro(g, x, s) {
  var b = H / 2 - g.h, a = (g.a - g.v) * s, k = g.ki, c = H / 2
  return 'C' + p(x + a * k, H - g.h) + ' ' + p(x + a, c + b * k) + ' ' + p(x + a, c) +
    'C' + p(x + a, c - b * k) + ' ' + p(x + a * k, g.h) + ' ' + p(x, g.h)
}
function letraC(g, x) {
  var c = x + g.a, r = c + g.braco
  return 'M' + p(r, 0) + 'H' + n(c) + fora(g, c, -1, 0, H) + 'H' + n(r) + 'V' + n(H - g.h) + 'H' + n(c) + dentro(g, c, -1) + 'H' + n(r) + 'Z'
}
function letraD(g, x) {
  var c = x + g.braco
  return 'M' + p(x, 0) + 'H' + n(c) + fora(g, c, 1, 0, H) + 'H' + n(x) + 'V' + n(H - g.h) + 'H' + n(c) + dentro(g, c, 1) + 'H' + n(x) + 'Z'
}
function voltaFora(g, x, reta) {
  var l = x + g.a, r = l + reta, a = g.a, b = H / 2, k = g.k
  return 'M' + p(l, 0) + 'H' + n(r) + fora(g, r, 1, 0, H) + 'H' + n(l) +
    'C' + p(l - a * k, H) + ' ' + p(x, b + b * k) + ' ' + p(x, b) + 'C' + p(x, b - b * k) + ' ' + p(l - a * k, 0) + ' ' + p(l, 0) + 'Z'
}
function letraO(g, x, reta) {
  var l = x + g.a, r = l + reta, a = g.a - g.v, b = H / 2 - g.h, k = g.ki, c = H / 2
  return voltaFora(g, x, reta) + 'M' + p(l, g.h) +
    'C' + p(l - a * k, g.h) + ' ' + p(l - a, c - b * k) + ' ' + p(l - a, c) + 'C' + p(l - a, c + b * k) + ' ' + p(l - a * k, H - g.h) + ' ' + p(l, H - g.h) +
    'H' + n(r) + dentro(g, r, 1) + 'Z'
}
function letraE(g, x) {
  var y = (H - g.h) / 2 - 0.6
  return 'M' + p(x, 0) + 'H' + n(x + g.e) + 'V' + n(g.h) + 'H' + n(x + g.v) + 'V' + n(y) + 'H' + n(x + g.meio) + 'V' + n(y + g.h) +
    'H' + n(x + g.v) + 'V' + n(H - g.h) + 'H' + n(x + g.e) + 'V' + H + 'H' + n(x) + 'Z'
}
function letraM(g, x) {
  var c = x + g.m / 2, i = x + g.v, o = x + g.m - g.v, m = g.vertice / (c - i), d = g.h * Math.sqrt(1 + m * m)
  return 'M' + p(x, H) + 'V0H' + n(i) + 'L' + p(c, g.vertice) + 'L' + p(o, 0) + 'H' + n(x + g.m) + 'V' + H + 'H' + n(o) + 'V' + n(d) +
    'L' + p(c, g.vertice + d) + 'L' + p(i, d) + 'V' + H + 'Z'
}

// letras({ abertura, pequeno }): abertura estica so a reta do O; a curva nunca muda.
function letras(op) {
  op = op || {}
  var g = op.pequeno ? PEQUENO : NORMAL, reta = Math.max(g.reta, (op.abertura || 0) - 2 * g.a), x = 0, r = {}
  r.C = letraC(g, x); x += g.a + g.braco + g.vaos[0]
  r.O = letraO(g, x, reta); r.janela = voltaFora(g, x, reta); r.xO = x; r.wO = 2 * g.a + reta; x += r.wO + g.vaos[1]
  r.D = letraD(g, x); x += g.a + g.braco + g.vaos[2]
  r.E = letraE(g, x); x += g.e + g.vaos[3]
  r.M = letraM(g, x); r.largura = x + g.m
  return r
}
var SIMBOLO = 'M62 0C24.8 0 0 23.4 0 58.5C0 93.6 24.8 117 62 117L62 101.5C34.1 101.5 15.5 84.3 15.5 58.5C15.5 32.7 34.1 15.5 62 15.5ZM60.21 30H93.79C111.92 30 124 41.4 124 58.5C124 75.6 111.92 87 93.79 87H60.21C42.08 87 30 75.6 30 58.5C30 41.4 42.08 30 60.21 30ZM59.28 45.5C51.01 45.5 45.5 50.7 45.5 58.5C45.5 66.3 51.01 71.5 59.28 71.5H94.72C102.99 71.5 108.5 66.3 108.5 58.5C108.5 50.7 102.99 45.5 94.72 45.5ZM92 0C129.2 0 154 23.4 154 58.5C154 93.6 129.2 117 92 117L92 101.5C119.9 101.5 138.5 84.3 138.5 58.5C138.5 32.7 119.9 15.5 92 15.5Z'

export { letras, PEQUENO, NORMAL }
// C e D sozinhos, para o desenho das duas portas. braco = parte reta.
export const formaC = (braco) => ({ d: letraC(Object.assign({}, NORMAL, { braco: braco }), 0), w: NORMAL.a + braco })
export const formaD = (braco) => ({ d: letraD(Object.assign({}, NORMAL, { braco: braco }), 0), w: NORMAL.a + braco })

export function logo(op) {
  op = op || {}
  var l = letras(op)
  return '<svg class="logo" viewBox="-1 -1 ' + n(l.largura + 2) + ' 102" fill="currentColor" aria-hidden="true"><path d="' + l.C + '"/><path class="logo-o" d="' + l.O + '"/><path d="' + l.D + l.E + l.M + '"/></svg>'
}
export const simbolo = () => '<svg viewBox="0 0 154 117" fill="currentColor" aria-hidden="true"><path d="' + SIMBOLO + '"/></svg>'

export const icone = {
  enviar: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" aria-hidden="true"><path d="M6 18 18 6M7.5 6H18v10.5"/></svg>',
  mais: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" aria-hidden="true"><path d="M12 4v16M4 12h16"/></svg>',
  fechar: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" aria-hidden="true"><path d="m5 5 14 14M19 5 5 19"/></svg>',
  certo: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" aria-hidden="true"><path d="m4 12.5 5.5 5.5L20 7"/></svg>',
  esquerda: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" aria-hidden="true"><path d="M15 4 7 12l8 8"/></svg>',
  direita: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" aria-hidden="true"><path d="m9 4 8 8-8 8"/></svg>',
}
