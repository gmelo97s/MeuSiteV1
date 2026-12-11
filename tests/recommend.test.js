import { test } from 'node:test'
import assert from 'node:assert/strict'
import { recommend } from '../src/recommend.js'
import { dishes, sides, drinks } from '../src/dishes.js'

test('o assistente entende as sugestões do cardápio e pedidos em português', async () => {
  const cases = [
    ['Pra dividir', 'pizza', 'caprese', 'uva'],
    ['Sem carne', 'salada', 'focaccia', 'cha'],
    ['Bem caprichado', 'burger', 'fritas', 'limao'],
    ['Quero algo leve', 'salada', 'focaccia', 'cha'],
    ['Quero algo leve e cítrico!', 'salada', 'focaccia', 'limao'],
    ['Um hambúrguer com batata e limonada', 'burger', 'fritas', 'limao'],
    ['Prefiro pizza e suco', 'pizza', 'caprese', 'uva'],
    ['Combo pra dividir', 'pizza', 'caprese', 'uva'],
    ['MASSA e CHA', 'massa', 'focaccia', 'cha'],
    ['Macarrão com fritas e chá', 'massa', 'fritas', 'cha'],
    ['Quero um hambuguer', 'burger', 'fritas', 'limao'],
    ['Piza', 'pizza', 'caprese', 'uva'],
    ['Pizza bem caprichada', 'pizza', 'caprese', 'uva'],
  ]
  for (const [query, main, extra, beverage] of cases) {
    const { item, side, drink, ai, reason } = await recommend(query)
    assert.deepEqual([item, side, drink], [main, extra, beverage], query)
    assert.ok(ai && reason.length > 15, query)
  }
})

test('as combinações usam IDs do catálogo e a escolha é determinística', async () => {
  for (const dish of dishes) {
    const answer = await recommend(dish.name)
    assert.deepEqual(answer, await recommend(dish.name))
    assert.equal(answer.item, dish.id)
    assert.ok(sides.some((side) => side.id === answer.side))
    assert.ok(drinks.some((drink) => drink.id === answer.drink))
  }
})

test('as exclusões têm prioridade sobre as combinações padrão', async () => {
  assert.notEqual((await recommend('não como carne')).item, 'burger')
  assert.notEqual((await recommend('hambúrguer sem fritas')).side, 'fritas')
  assert.equal((await recommend('pizza sem bebida')).drink, null)
  assert.equal((await recommend('massa sem acompanhamento')).side, null)
  assert.equal((await recommend('salada sem bebida nem fritas')).drink, null)
  assert.equal((await recommend('pizza sem queijo')).item, null)
  assert.equal((await recommend('só o prato de massa')).side, null)
})

test('em caso de alergia ou restrição desconhecida, orienta a consultar a equipe', async () => {
  for (const query of [
    'pizza sem glúten',
    'sem leite',
    'alérgico a camarão',
    'tenho intolerância à lactose',
  ]) {
    const { item, side, drink, ai, reason } = await recommend(query)
    assert.deepEqual([item, side, drink, ai], [null, null, null, false], query)
    assert.match(reason, /equipe/)
  }
})

test('pedidos desconhecidos não viram combinações arbitrárias', async () => {
  for (const query of ['', 'sushi', 'pastel', 'abacaxi', '???']) {
    const answer = await recommend(query)
    assert.equal(answer.item, null, query)
    assert.equal(answer.ai, false)
  }
})
