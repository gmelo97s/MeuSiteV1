import { tag, icon, cta } from './brand.js'

const chapterIcons = [
  'M2 12Q12 -3 22 12Q12 27 2 12ZM15 12a3 3 0 1 0 -6 0 3 3 0 1 0 6 0Z',
  'M3 7h5m5 0h8M3 17h10m5 0h3M13 7a2.5 2.5 0 1 0 -5 0 2.5 2.5 0 1 0 5 0ZM18 17a2.5 2.5 0 1 0 -5 0 2.5 2.5 0 1 0 5 0Z',
  'M21 11.5a9 8.5 0 1 0 -16.4 4.8L3 21l5.4-1.7A9 8.5 0 0 0 21 11.5ZM8 11.5h.1m3.9 0h.1m3.9 0h.1',
]

const menuLink = `<a class="menu-jump" href="#cardapio">
  <svg class="icon" viewBox="0 0 24 24" aria-hidden="true"><path d="m12 2 9 5v10l-9 5-9-5V7zm0 20V12M3 7l9 5 9-5"/></svg>
  <span><span class="wide-copy">Testar </span>cardápio 3D</span>
  ${icon('down')}
</a>`

export function landing(c) {
  const emphasis = c.headline.endsWith(c.emphasis) ? c.emphasis : c.headline.slice(-1)
  const hasMenu = c.slug === 'restaurantes'
  const testOrder = `<a class="try" href="#exemplo">${c.mobile.action} ${icon('right')}</a>`
  return `<section class="landing" style="--tint:${c.color};--focus:${c.focus}%">
    <div class="launch-scene" aria-hidden="true">
      <img src="/art/${c.slug}.webp" alt="" width="587" height="887">
      <div class="launch-shade"></div>
      <div class="launch-light"></div>
    </div>
    <div class="wrap launch">
      <div class="pitch">
        ${tag('Sites para ' + c.label)}
        <h1><span class="wide-copy">${c.headline.slice(0, -emphasis.length)}<span class="emphasis">${emphasis.slice(0, -1)}<i>${emphasis.at(-1)}</i></span></span><span class="compact-copy">${c.mobile.title.slice(0, -1)}<i>${c.mobile.title.slice(-1)}</i></span></h1>
        <p class="lead">${c.lead}</p>
        <div class="actions">${cta(c.cta)}${hasMenu ? menuLink : testOrder}</div>
        <p class="conditions">${icon('check')} Prévia grátis em até 24 horas. Só paga se aprovar.</p>
      </div>
      <div class="example" id="exemplo">
        <div class="launch-shadow" aria-hidden="true"></div>
        <div class="launch-rig">
          <div class="handset">
            <div class="shell" aria-hidden="true"><i></i><i></i><i></i></div>
            <div class="demo">
              <img src="/art/${c.slug}.webp" width="587" height="887" alt="" fetchpriority="high">
              <span class="sheen" aria-hidden="true"></span>
              <span class="demo-brand">${c.brand}</span>
              <span class="compact-copy demo-note">Marca fictícia</span>
              ${hasMenu ? menuLink : ''}
              <div class="demo-open">
                <h2>${c.product}</h2>
                <p>${c.caption}</p>
                <button class="demo-button"><span class="wide-copy">${c.action}</span><span class="compact-copy">${c.mobile.action}</span> ${icon('right')}</button>
              </div>
              <div class="demo-options" hidden>
                <h3>${c.question}</h3>
                ${c.options.map((option) => `<button class="pick">${option} ${icon('right')}</button>`).join('')}
                <button class="demo-back">Voltar</button>
              </div>
              <div class="demo-result" hidden>
                <span>Assim chega no seu WhatsApp</span>
                <p data-reply="${c.result}" role="status"></p>
                <small class="compact-copy">Simulação. Nenhuma mensagem enviada.</small>
                <button class="demo-button">Testar de novo ${icon('right')}</button>
              </div>
            </div>
          </div>
        </div>
        <p class="demo-label">${hasMenu ? testOrder : 'Exemplo interativo'} · Marca fictícia</p>
      </div>
    </div>
  </section>`
}

export function moment(c) {
  return `<section class="moment section">
    <div class="wrap">
      <div data-rise>
        ${tag('Do lado de quem compra')}
        <h2>${c.story}</h2>
        <p class="argument">${c.argument}</p>
      </div>
      <ol>${c.steps.map(([h, p], i) => `<li data-rise><span class="eyebrow">0${i + 1}</span><div><h3>${h}</h3><p>${p}</p></div></li>`).join('')}</ol>
      <div class="compact-copy chapters">
        ${c.steps
          .map(
            ([, p], i) => `<details name="journey" ${i === 0 ? 'open' : ''}>
          <summary><span><svg class="icon" viewBox="0 0 24 24" aria-hidden="true"><path d="${chapterIcons[i]}"/></svg></span>${c.mobile.chapters[i]} ${icon('chevron')}</summary>
          <p>${p}</p>
        </details>`,
          )
          .join('')}
      </div>
    </div>
  </section>`
}
