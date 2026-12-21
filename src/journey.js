import { tag, icon, cta } from './brand.js'

const finishes = [
  ['cafe', 'Café', '#663920'],
  ['preto', 'Preto', '#202020'],
  ['caramelo', 'Caramelo', '#be6c30'],
]

const order = 'Oi! Quero a Bolsa Lua na cor {opcao}. Vocês entregam na Bela Vista?'

function night() {
  return `<section class="night" id="a-noite" aria-labelledby="night-title">
    <img src="/art/noite.webp" alt="" class="city" width="1672" height="941" loading="lazy">
    <div class="wrap">
      <div class="story">
        ${tag('São Paulo &nbsp; / &nbsp; 23h47')}
        <h2 id="night-title">Uma dúvida<br>ou um pedido<i>?</i></h2>
        <p class="night-lead">A loja já fechou. A Júlia acabou de ver uma bolsa no seu Instagram. Qual mensagem você prefere ler de manhã?</p>
        <div class="night-messages" aria-label="Duas mensagens possíveis da Júlia">
          <div class="night-message">
            <h3>Antes <span>Sem site</span></h3>
            <p>“Oi! Quanto custa essa bolsa? Tem marrom?”</p>
          </div>
          <div class="night-message">
            <h3>Depois <span>Com o site da Codem</span></h3>
            <p>“${order.replace('{opcao}', 'café')}”</p>
          </div>
        </div>
        <div class="night-foot">
          <a href="#vitrine">Veja o que mudou ${icon('down')}</a>
          <small>Exemplo ilustrativo</small>
        </div>
      </div>
    </div>
  </section>`
}

function socialPost() {
  return `<div class="social-preview">
      <p class="comparison-label">No Instagram</p>
      <figure class="post">
        <div class="post-head"><b>A</b> alva.bolsas <span aria-hidden="true">•••</span></div>
        <img src="/art/lua-post.webp" width="621" height="621" alt="Mulher com a bolsa Lua no ombro" loading="lazy">
        <figcaption>
          <svg viewBox="0 0 94 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
            <path d="M12 21 3.7 13A6.1 6.1 0 0 1 12 4.1 6.1 6.1 0 0 1 20.3 13Z M53 16a9.6 9.6 0 1 0-4.2 4.2L55 22Z M70 3h22l-7 18-5-10ZM80 11l12-8"/>
          </svg>
          <p><b>alva.bolsas</b> Chegou a Lua! Preço e cores pelo direct.</p>
        </figcaption>
      </figure>
    </div>`
}

function itemPage() {
  return `<div class="item-preview">
      <p class="comparison-label">No site</p>
      <div class="item-page">
        <div class="item-head">
          <b>ALVA</b><span>COLEÇÃO LUA</span>
        </div>
        <div class="item-content">
          <div class="item-photos">
          ${finishes.map(([slug, label], i) => `<img src="/art/lua-${slug}.webp" width="621" height="621" alt="Bolsa Lua na cor ${label}" loading="lazy" ${i ? 'hidden' : ''}>`).join('')}
          </div>
          <div class="item-details">
            <h3>Bolsa Lua</h3>
            <strong>R$ 389</strong>
            <p>Couro natural <span>·</span> 26 × 18 cm</p>
            <fieldset>
              <legend>Escolha a cor <b data-finish>Café</b></legend>
              <div class="swatches">
              ${finishes
                .map(
                  ([slug, label, color], i) => `<label style="--leather:${color}">
                <input type="radio" name="cor-lua" value="${i}" aria-label="${label}" ${i ? '' : 'checked'}>
                <span></span>
              </label>`,
                )
                .join('')}
              </div>
            </fieldset>
            <a class="item-next" href="#pedido">Ver mensagem ${icon('down')}</a>
          </div>
        </div>
      </div>
    </div>`
}

function storefront() {
  return `<section class="storefront" id="vitrine" aria-labelledby="store-title">
    <div class="wrap">
      <div class="store-intro" data-rise>
        <h2 id="store-title">O post atrai.<br> O site responde<i>.</i></h2>
        <p>Pelo link da bio, a Júlia viu o preço, conferiu as medidas e escolheu a cor. <strong>Agora é a sua vez.</strong></p>
      </div>
      <div class="comparison">
        ${socialPost()}
        <div class="bio-path">
          <span>Link da bio</span>
          <svg viewBox="0 0 100 18" aria-hidden="true">
            <path d="M0 9H97m-8-7 8 7-8 7" fill="none" stroke="currentColor" stroke-width="1.5"/>
            <circle cy="9" r="3" fill="currentColor"/>
          </svg>
        </div>
        ${itemPage()}
      </div>
      <small class="made-up">A Alva é uma marca inventada para este exemplo.</small>
    </div>
  </section>`
}

// Only pass the sales example for each segment to the page. The larger
// campaign texts stay in the corresponding static HTML files.
function sample(c) {
  const shop = c.slug === 'lojas'
  const [before, after] = (shop ? order : c.result).split('{opcao}')
  const values = shop ? finishes.map(([, label]) => label) : c.options
  return `<div class="order-sample" data-example="${c.slug}" data-start="${before}" data-end="${after}" ${shop ? '' : 'hidden'}>
      <p class="order-product">${c.product}</p>
      <fieldset>
        <legend>${shop ? 'Qual cor você quer?' : c.question}</legend>
        <div>${values
          .map(
            (label, i) => `<label>
           <input type="radio" value="${shop ? label.toLowerCase() : label}" name="choice-${c.slug}" ${i ? '' : 'checked'}>
           <span>${label}</span>
          </label>`,
          )
          .join('')}</div>
      </fieldset>
    </div>`
}

function simulate(campaigns) {
  return `<section id="pedido" class="order" aria-labelledby="order-title">
    <div class="wrap">
      <div class="order-intro">
        ${tag('Teste como cliente')}
        <h2 id="order-title">E no seu<br> WhatsApp<i>?</i></h2>
        <p>Escolha o ramo e faça o papel do cliente. Veja a mensagem que chegaria à sua equipe.</p>
      </div>
      <div class="order-controls">
        <label class="sector-control">
          <img src="/art/lua-cafe.webp" width="42" height="42" alt="" loading="lazy">
          <select id="order-sector" aria-label="Escolha um ramo para testar">
            ${campaigns.map((c) => `<option value="${c.slug}" data-color="${c.color}" ${c.slug === 'lojas' ? 'selected' : ''}>${c.label}</option>`).join('')}
          </select>
          ${icon('chevron')}
        </label>
        ${campaigns.map(sample).join('')}
      </div>
      <div class="order-preview">
        <div class="order-device">
          <img class="order-cover" src="/art/lua-cafe.webp" alt="" width="587" height="887" loading="lazy">
          <div class="order-clock" aria-hidden="true">23<span>:</span>47</div>
          <div class="order-notice">
            <div class="order-meta"><span class="chat-mark" aria-hidden="true">
              <svg viewBox="0 0 32 32" fill="none" stroke="white" stroke-linecap="round" stroke-width="2.3">
                <path d="M5 22a12.4 12.4 0 1 1 5 5L3 29Z"/>
                <path d="M10 9c2-1 2-.4 3 2l1 2-1.5 2q2 4 5.5 5l2-2 4 2a4 4 0 0 1-4 4Q10 21 8 13q0-3 2-4" stroke="none" fill="white"/>
              </svg>
            </span>WhatsApp<small>agora</small></div>
            <p aria-live="polite" aria-atomic="true" class="order-reply">Oi! Quero a Bolsa Lua na cor <strong>café</strong>. Vocês entregam na Bela Vista?</p>
          </div>
        </div>
        <small>Simulação. Nenhuma mensagem é enviada.</small>
      </div>
      <div class="order-links">
        ${cta('Quero minha prévia grátis')}
        <a class="order-more" href="/lojas/"><span>Ver sites para lojas</span> ${icon('up')}</a>
      </div>
    </div>
  </section>`
}

export function journey(campaigns) {
  return night() + storefront() + simulate(campaigns)
}
