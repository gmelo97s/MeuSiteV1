// Classificador de intenção do Brasa. Os exemplos rotulados ficam no navegador.
// As palavras reconhecem os itens e os trigramas acomodam pequenos erros de digitação.
import { dishes, drinks, sides } from './dishes.js'

const examples = {
  pizza: [
    'pizza',
    'pizza margherita',
    'marguerita',
    'muçarela manjericão',
    'pizza de queijo',
    'pra dividir',
    'compartilhar',
    'duas pessoas',
    'para dois',
    'somos 2',
    'casal',
    'em fatias',
    'mussarela',
    'pitza',
  ],
  burger: [
    'hambúrguer',
    'burger',
    'smash',
    'duplo da casa',
    'sanduíche',
    'lanche',
    'cheddar',
    'pão brioche',
    'carne',
    'carne e queijo',
    'cebola caramelizada',
    'bem caprichado',
    'caprichada',
    'muita fome',
    'lanchinho',
    'sanduba',
    'reforçado',
    'bem servido',
    'sustança',
    'suculento',
    'matando a fome',
  ],
  salada: [
    'salada',
    'salada tropical',
    'leve',
    'leveza',
    'levinho',
    'fresco',
    'fresquinho',
    'refrescante',
    'frutas',
    'manga',
    'rúcula',
    'folhas',
    'abacate',
    'verde',
    'vegetariano',
    'vegetariana',
    'sem carne',
    'vegano',
    'vegana',
    'fit',
    'dia de calor',
    'levinha',
    'saudável',
    'saladinha',
    'barato',
  ],
  massa: [
    'massa',
    'massas',
    'linguine',
    'sugo',
    'macarrão',
    'espaguete',
    'pasta',
    'molho vermelho',
    'molho de tomate',
    'tomates assados',
    'alho',
    'italiano',
    'quentinho',
    'comida de conforto',
    'dia de frio',
  ],
  fritas: ['batata', 'batatas', 'fritas', 'batatinha', 'crocante', 'crocância', 'flor de sal'],
  caprese: ['caprese', 'búfala', 'entrada fria'],
  focaccia: ['focaccia', 'pão com azeite', 'alecrim', 'pãozinho'],
  limao: ['limonada', 'limão', 'cítrico', 'cítrica', 'azedinho', 'azedo', 'hortelã'],
  cha: ['chá', 'chá gelado', 'laranja', 'açúcar', 'pouco doce'],
  uva: ['suco', 'uva', 'suco integral', 'docinho', 'bebida doce'],
}

const normalize = (text) =>
  text
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/[^a-z0-9]+/g, ' ')
    .trim()
const stop = new Set(
  (
    'o a os as um uma de do da das dos e com em na no que pra para pro ' +
    'quero prefiro queria pode ser bem algo esta estou me meu por favor prato combo gostaria indica pedido opcao tem ai isso melhor hoje bebida'
  ).split(' '),
)

function features(text) {
  const keys = new Set()
  for (const word of text.split(' ')) {
    if (!word || stop.has(word)) continue
    keys.add('=' + word)
    if (word.length < 3) continue
    const token = '^' + word + '$'
    for (let i = 0; i < word.length; i++) keys.add(token.slice(i, i + 3))
  }
  return keys
}

// TF binário e IDF suavizada. O índice é ajustado uma vez no primeiro import dinâmico.
function fit(corpus) {
  const docs = Object.entries(corpus).flatMap(([id, phrases]) =>
    phrases.map((phrase) => ({ id, keys: features(normalize(phrase)) })),
  )
  const frequency = new Map()
  for (const { keys } of docs) {
    for (const key of keys) frequency.set(key, (frequency.get(key) || 0) + 1)
  }
  const vector = (keys) => {
    const weights = new Map()
    let norm = 0
    for (const key of keys) {
      if (!frequency.has(key)) {
        norm += 15
        continue
      }
      const idf = 1 + Math.log((docs.length + 1) / (frequency.get(key) + 1))
      const w = key.startsWith('=') ? idf * 2 : idf
      norm += w * w
      weights.set(key, w)
    }
    for (const [key, value] of weights) weights.set(key, value / Math.sqrt(norm))
    return weights
  }
  const index = docs.map(({ id, keys }) => ({ id, weights: vector(keys) }))
  return (text) => {
    const q = vector(features(text))
    return index
      .map(({ id, weights }) => {
        let score = 0
        for (const [key, w] of weights) score += w * (q.get(key) || 0)
        return { id, score }
      })
      .sort((a, b) => b.score - a.score)
  }
}

const classify = fit(examples)
const vocabulary = new Set(
  Object.values(examples)
    .flat()
    .flatMap((x) => normalize(x).split(' ')),
)

// Rejeite consultas fora do domínio. Uma pequena sobreposição de letras
// (ex. "pastel" e "pasta") sozinha seria insuficiente para sugerir um prato.
function recognized(text) {
  return text.split(' ').some((word) => {
    if (!word || stop.has(word)) return false
    if (vocabulary.has(word)) return true
    if (word.length < 4) return false
    for (const term of vocabulary) {
      if (Math.abs(term.length - word.length) > 1) continue
      let i = 0
      while (i < term.length && word[i] === term[i]) i++
      if (
        word.slice(i + Number(word.length >= term.length)) ===
        term.slice(i + Number(term.length >= word.length))
      )
        return true
    }
    return false
  })
}

// Votação ponderada entre os três vizinhos mais próximos de cada tipo de item.
function best(matches, options) {
  const scores = new Map()
  const neighbors = matches.filter((m) => m.score >= 0.3 && options.some((o) => o.id === m.id)).slice(0, 3)
  for (const { id, score } of neighbors) scores.set(id, (scores.get(id) || 0) + score ** 3)
  return [...scores].sort((a, b) => b[1] - a[1])[0]?.[0]
}

const avoid = {
  carne: ['burger'],
  carnes: ['burger'],
  hamburguer: ['burger'],
  burger: ['burger'],
  cheddar: ['burger'],
  cebola: ['burger'],
  pizza: ['pizza'],
  salada: ['salada'],
  massa: ['massa', 'pizza'],
  macarrao: ['massa'],
  queijo: ['pizza', 'caprese', 'burger'],
  mucarela: ['pizza', 'caprese'],
  mussarela: ['pizza', 'caprese'],
  tomate: ['pizza', 'caprese', 'massa', 'salada'],
  alho: ['massa'],
  manga: ['salada'],
  abacate: ['salada'],
  batata: ['fritas'],
  batatas: ['fritas'],
  fritas: ['fritas'],
  fritura: ['fritas'],
  frituras: ['fritas'],
  pao: ['burger', 'focaccia'],
  caprese: ['caprese'],
  focaccia: ['focaccia'],
  limonada: ['limao'],
  limao: ['limao', 'salada'],
  cha: ['cha'],
  laranja: ['cha'],
  suco: ['uva'],
  uva: ['uva'],
}

const sideReason = {
  fritas: 'As batatas dão crocância ao pedido.',
  focaccia: 'A focaccia traz o aroma do alecrim.',
  caprese: 'O manjericão fresco perfuma a caprese.',
}
const drinkReason = {
  limao: 'A limonada com hortelã dá o toque cítrico.',
  cha: 'O chá gelado tem laranja e vai sem açúcar.',
  uva: 'O suco de uva traz a doçura da fruta.',
}

const unavailable = (reason) => ({ item: null, side: null, drink: null, ai: false, reason })
const safety =
  'Tem uma restrição alimentar? Confirme os ingredientes e o preparo com a equipe antes de pedir.'

export async function recommend(query) {
  let text = normalize(String(query ?? '').slice(0, 400))
  if (/alerg|intoler|celiac|gluten|lactos|amendoim|diabet|anafil|contamin|restricao alimentar/.test(text)) {
    return unavailable(safety)
  }

  // A recomendação não muda receitas nem certifica a ausência de alérgenos.
  const excluded = new Set()
  const noSide = /\b(?:sem acompanhamento[s]?|sem entrada|so o prato)\b/.test(text)
  const noDrink = /\b(?:sem bebida[s]?|so o prato)\b/.test(text)
  const meatFree = /\b(?:sem|nao como|nao quero) carne[s]?\b/.test(text)
  let unknown = false
  text = text
    .replace(/\b(?:sem acompanhamento[s]?|sem entrada|sem bebida[s]?|so o prato)\b/g, ' ')
    .replace(/\bsem acucar\b/g, 'cha')
    .replace(/\b(?:nada|nao quero(?: algo)?|sem) pesad[oa]\b/g, 'leve')
    .replace(/\bnao (?:quero|gosto|como|bebo|curto|posso comer|posso beber|consumo)\b/g, 'sem')
    .replace(/\b(?:sem|nem|exceto|menos|evito) (?:(?:de|o|a|os|as|um|uma) )?([a-z0-9]+)/g, (_, word) => {
      if (!Object.hasOwn(avoid, word)) unknown = true
      else avoid[word].forEach((id) => excluded.add(id))
      return ' '
    })
  if (unknown) return unavailable(safety)
  if (/\b(?:vegano|vegana|vegetariano|vegetariana)\b/.test(text)) excluded.add('burger')
  if (/\bvegan[oa]\b/.test(text)) ['pizza', 'caprese', 'massa'].forEach((id) => excluded.add(id))
  const allowed = (options) => options.filter((o) => !excluded.has(o.id))
  // Se a única preferência for a exclusão da carne, classifique a intenção inteira.
  if (!features(text).size && meatFree) text = 'sem carne'
  const matches = recognized(text) ? classify(text) : []
  // Um pedido de "pizza caprichada" deve priorizar o prato nomeado.
  const main = text.match(
    /\b(pizza|margherita|marguerita|burger|hamburguer|smash|massa|macarrao|linguine|salada)\b/,
  )?.[0]
  const itemId = best(main ? classify(main) : matches, dishes)
  const sideId = noSide ? null : best(matches, sides)
  const drinkId = noDrink ? null : best(matches, drinks)
  if (!itemId && !sideId && !drinkId && !excluded.size) {
    return unavailable('Tente uma pista como “algo leve”, “pra dividir” ou o nome de um prato do cardápio.')
  }
  if ([itemId, sideId, drinkId].some((id) => excluded.has(id))) {
    return unavailable(
      'Essa combinação inclui um ingrediente que você quer evitar. Escolha outro prato ou fale com a equipe.',
    )
  }
  const available = allowed(dishes)
  const dish =
    available.find((d) => d.id === itemId) ||
    available.find((d) => d.side === sideId || d.drink === drinkId) ||
    available.find((d) => d.id === 'salada') ||
    available[0]
  if (!dish) return unavailable(safety)
  const side = noSide ? null : sideId || (excluded.has(dish.side) ? allowed(sides)[0]?.id : dish.side)
  const drink = noDrink ? null : drinkId || (excluded.has(dish.drink) ? allowed(drinks)[0]?.id : dish.drink)
  if ((!noSide && !side) || (!noDrink && !drink)) return unavailable(safety)
  let reason =
    side === dish.side && drink === dish.drink
      ? dish.reason
      : [sideReason[side], drinkReason[drink]].filter(Boolean).join(' ') ||
        'Só o prato principal, como você pediu.'
  if (/\bvegan[oa]\b/.test(text)) {
    reason = 'A salada tropical é vegana. Confirme o preparo dos demais itens com a equipe.'
  }
  return { item: dish.id, side, drink, reason, ai: Boolean(itemId || sideId || drinkId) }
}
