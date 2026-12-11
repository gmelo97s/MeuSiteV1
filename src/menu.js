import { dishes, drinks, sides } from './dishes.js'
import { icon, tag } from './brand.js'

const symbols = {
  cube: 'm12 2 9 5v10l-9 5-9-5V7zm0 20V12M3 7l9 5 9-5M7.5 4.5l9 5',
  voice: 'M9 6a3 3 0 0 1 6 0v6a3 3 0 0 1-6 0zM5.5 11v1a6.5 6.5 0 1 0 13 0v-1M12 18.5V22M9 22h6',
  enter: 'M12 20V4M5 11l7-7 7 7',
  minus: 'M5 12h14',
  spark: 'M10 5q0 8-8 8 8 0 8 8 0-8 8-8-8 0-8-8ZM18 1v7m-3.5-3.5h7',
  bag: 'M5.1 7.5h13.8l1.3 12a1 1 0 0 1-1 1.1H4.8a1 1 0 0 1-1-1.1zM9 10V6a3 3 0 0 1 6 0v4',
}
const glyph = (name) =>
  `<svg class="icon" viewBox="0 0 24 24" aria-hidden="true"><path d="${symbols[name]}"/></svg>`

function extra(group, initial) {
  return `<button type="button" class="br-extra" data-extra="${group}" aria-pressed="false">
    <span class="br-photo" data-food="${initial.id}" aria-hidden="true"></span>
    <span><strong>${initial.name}</strong><small>+ R$ ${initial.price}</small></span>
    <span class="br-switch" aria-hidden="true">${icon('plus')}${icon('check')}</span>
  </button>`
}

function basket() {
  return `<dialog class="br-order" aria-labelledby="br-order-title">
    <form method="dialog" class="br-receipt">
      <header><span class="br-logo">Brasa</span><button aria-label="Fechar pedido">${icon('close')}</button></header>
      <h3 id="br-order-title">Seu pedido</h3>
      <ol></ol>
      <div class="br-sum">
        <div class="br-qty" role="group" aria-label="Quantidade de combos">
          <button type="button" aria-label="Diminuir quantidade" data-adjust="-1">${glyph('minus')}</button>
          <output>1</output>
          <button type="button" aria-label="Aumentar quantidade" data-adjust="1">${icon('plus')}</button>
        </div>
        <strong aria-live="polite"></strong>
      </div>
      <label>Observação <small>Opcional</small>
        <textarea maxlength="160" rows="2" placeholder="Ex. Molho à parte, por favor."></textarea>
      </label>
      <p class="br-preview">Como chegaria no WhatsApp</p>
      <p class="br-message"></p>
      <p class="br-note">Pedido de demonstração. Nenhuma mensagem será enviada.</p>
      <button class="br-submit">Voltar ao cardápio ${icon('right')}</button>
    </form>
  </dialog>`
}

export function menu() {
  const pizza = dishes[0]
  return `<section class="brasa" id="cardapio" aria-labelledby="br-title">
    <div class="wrap">
      <div class="br-copy" data-rise>
        <div>${tag('Cardápio interativo')}<h2 id="br-title">A fome tem voz<i>.</i></h2></div>
        <p>Peça uma combinação à IA por voz ou texto. Com a câmera de um celular compatível, veja a pizza na sua mesa em tamanho real.</p>
      </div>
      <div class="br-app" data-rise>
        <div class="br-search">
          <label for="br-query">${glyph('spark')} Assistente Brasa</label>
          <form role="search" aria-label="Buscar no cardápio">
            <input id="br-query" type="search" placeholder="Quero algo leve" autocomplete="off" maxlength="180" enterkeyhint="search" required aria-label="O que você quer comer?">
            <button class="br-mic" type="button" aria-label="Buscar por voz" aria-pressed="false" title="Buscar por voz">${glyph('voice')}<span aria-hidden="true"></span></button>
            <button class="br-go" type="submit" aria-label="Pedir sugestão">${glyph('enter')}</button>
          </form>
          <div class="br-chips">${['Pra dividir', 'Sem carne', 'Bem caprichado'].map((phrase) => `<button type="button">${phrase}</button>`).join('')}</div>
          <p class="br-status" role="status"></p>
        </div>
        <div class="br-stage">
          <span class="br-logo">Brasa</span><span class="br-demo">Demonstração</span>
          <div class="br-art" aria-hidden="true">
            <div class="br-halo"></div>
            <div class="br-product">
              <img width="1200" height="900" loading="lazy" src="/art/pizza.webp" alt="">
              <span class="br-photo" hidden></span>
            </div>
          </div>
          <button type="button" data-pizza>${glyph('cube')} Ver na minha mesa</button>
          <div class="br-dishes" role="group" aria-label="Escolher prato">
            ${dishes.map((dish, i) => `<button type="button" data-main="${dish.id}" aria-pressed="${i === 0}">${['Pizza', 'Burger', 'Salada', 'Massa'][i]}</button>`).join('')}
          </div>
        </div>
        <div class="br-result">
          <div class="br-dish" aria-live="polite" aria-atomic="true">
            <h3>${pizza.name}</h3><strong>R$ ${pizza.price}</strong>
            <p>${pizza.description}</p>
          </div>
          <div class="br-combo">
            <h4>Sugestão do cardápio</h4>
            <p>${pizza.reason}</p>
            <div class="br-extras">
              ${extra(
                'side',
                sides.find((item) => item.id === pizza.side),
              )}
              ${extra(
                'drink',
                drinks.find((item) => item.id === pizza.drink),
              )}
            </div>
          </div>
          <button type="button" class="br-submit" aria-haspopup="dialog">${glyph('bag')} Ver pedido <strong>R$ ${pizza.price}</strong>${icon('right')}</button>
        </div>
        <div class="br-unknown" hidden>
          <h3>Vamos tentar de novo?</h3>
          <p role="status"></p>
          <button type="button">Ver o cardápio ${icon('right')}</button>
        </div>
      </div>
      ${basket()}
    </div>
  </section>`
}
