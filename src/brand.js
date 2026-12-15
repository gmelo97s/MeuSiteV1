export const phone = '5511937654207'
export const brand = `<svg viewBox="-1 -1 984 102" class="wordmark" aria-hidden="true">
    <path d="M149,7 H58 A51,43 0 0 0 7,50 A51,43 0 0 0 58,93 H149" fill="none" stroke="currentColor" stroke-width="14"/>
    <rect x="215" y="7" width="142" height="86" rx="51" ry="43" fill="none" stroke="currentColor" stroke-width="14"/>
    <path d="M425,7 H514 A51,43 0 0 1 565,50 A51,43 0 0 1 514,93 H425" fill="none" stroke="currentColor" stroke-width="14"/>
    <g fill="currentColor"><rect x="626" y="0" width="14" height="100"/><rect x="626" y="0" width="135" height="14"/><rect x="626" y="43" width="122" height="14"/><rect x="626" y="86" width="135" height="14"/></g>
    <polygon fill="currentColor" points="820,100 820,0 834,0 901,55 968,0 982,0 982,100 968,100 968,18.11 901,73.11 834,18.11 834,100"/>
</svg>`

const paths = {
  up: 'M5 19 19 5M5 5h14v14',
  right: 'M3 12H21 M13 4l8 8-8 8',
  left: 'M21 12H3 M11 20l-8-8 8-8',
  down: 'M12 2v20M4 14l8 8 8-8',
  chevron: 'm5 9 7 7 7-7',
  close: 'M5 5l14 14M5 19 19 5',
  code: 'm7 7-5 5 5 5m10-10 5 5-5 5M14 4l-4 16',
  search: 'M21 21l-5-5 M18 10.5a7.5 7.5 0 1 1-15 0a7.5 7.5 0 1 1 15 0',
  plus: 'M12 3v18M3 12h18',
  house: 'M3.5 10.2 12 3l8.5 7.2V20a1 1 0 0 1-1 1H15v-6H9v6H4.5a1 1 0 0 1-1-1Z',
  cards: 'M4 11a2 2 0 0 1 2-2h12a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2Z M6 6h12M8 3h8',
  planet: 'M20 12a8 8 0 1 1-16 0 8 8 0 1 1 16 0 M4.4 12C-6 20 8 17 14 14S26 5.5 18 7.5',
  expand: 'M9 4H4v5m11-5h5v5M4 15v5h5m6 0h5v-5',
  check: 'm3 12 6 6 12-12',
  whatsapp: 'M3.5 20.5l1.3-4.2A8.5 8.5 0 1 1 8 19.4Z M9 8.5c0 3.5 3 6.5 6.5 6.5l1.2-1.6-2.2-1.1-1 .9a5 5 0 0 1-2.7-2.7l.9-1-1.1-2.2Z',
  lock: 'M6 11h12v9H6Z M8.5 11V8a3.5 3.5 0 0 1 7 0v3',
  globe: 'M21 12a9 9 0 1 1-18 0 9 9 0 1 1 18 0 M3 12h18 M12 3c3 3.2 3 14.8 0 18 M12 3c-3 3.2-3 14.8 0 18',
  bolt: 'M13 2 4 14h7l-1 8 9-12h-7Z',
  menu: 'M4 8h16M4 16h16',
  tag: 'M20.6 13.4l-7.2 7.2a2 2 0 0 1-2.8 0L3 13V3h10l7.6 7.6a2 2 0 0 1 0 2.8Z M7.5 7.5h.01',
}
export const icon = (name) =>
  `<svg class="icon" viewBox="0 0 24 24" aria-hidden="true"><path d="${paths[name]}"/></svg>`
export const play =
  '<svg class="play" viewBox="0 0 16 16" aria-hidden="true"><path d="M4 2a.8.8 0 0 1 1.2-.7l9.4 6a.84.84 0 0 1 0 1.4l-9.4 6A.8.8 0 0 1 4 14z"/></svg>'
export const tag = (text) => `<p class="tag"><span class="ticks" aria-hidden="true"></span>${text}</p>`
export const cta = (text = 'Quero minha prévia') =>
  `<a class="action" href="https://wa.me/${phone}?text=Quero%20minha%20pr%C3%A9via%20gr%C3%A1tis" data-brief>${text} ${icon('up')}</a>`
