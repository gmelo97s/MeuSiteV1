// Catálogo fictício do Brasa. Preços em reais.
export const dishes = [
  {
    id: 'pizza',
    name: 'Pizza Margherita',
    description:
      'Massa de longa fermentação, muçarela, tomate e manjericão fresco. 30 cm, serve duas pessoas.',
    price: 58,
    side: 'caprese',
    drink: 'uva',
    reason: 'A caprese antecipa o sabor do manjericão. O suco de uva equilibra a acidez do tomate.',
  },
  {
    id: 'burger',
    name: 'Duplo da casa',
    description: 'Dois smash burgers de carne bovina, cheddar e cebola caramelizada no pão brioche.',
    price: 29,
    side: 'fritas',
    drink: 'limao',
    reason: 'Fritas crocantes pra acompanhar o smash e limonada com hortelã pra refrescar entre as mordidas.',
  },
  {
    id: 'salada',
    name: 'Salada tropical',
    description: 'Rúcula, manga, tomate-cereja e abacate com azeite e limão. Uma opção vegana.',
    price: 26,
    side: 'focaccia',
    drink: 'cha',
    reason: 'A focaccia dá crocância às folhas e o chá com laranja realça a manga sem adoçar demais.',
  },
  {
    id: 'massa',
    name: 'Linguine ao sugo',
    description: 'Massa de sêmola de trigo com molho de tomates assados, alho e manjericão.',
    price: 34,
    side: 'focaccia',
    drink: 'limao',
    reason: 'A focaccia pega o molho que fica no prato. A limonada traz frescor ao tomate assado.',
  },
]
export const sides = [
  { id: 'fritas', name: 'Fritas', description: 'Batatas douradas com flor de sal.', price: 10 },
  { id: 'caprese', name: 'Caprese', description: 'Muçarela de búfala, tomate e manjericão.', price: 15 },
  {
    id: 'focaccia',
    name: 'Focaccia',
    description: 'Pão de fermentação natural, azeite e alecrim.',
    price: 12,
  },
]
export const drinks = [
  { id: 'limao', name: 'Limonada', description: 'Limão, hortelã e gelo. 350 ml.', price: 11 },
  { id: 'cha', name: 'Chá gelado', description: 'Chá preto com laranja, sem açúcar. 350 ml.', price: 9 },
  { id: 'uva', name: 'Suco de uva', description: 'Suco de uva integral. 350 ml.', price: 13 },
]
