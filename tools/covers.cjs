// Gera as imagens de compartilhamento a partir do próprio site em execução.
const { chromium } = require('playwright')
const { mkdirSync, writeFileSync } = require('node:fs')

const css = `
  .header nav,.contact,.console,.actions,.pitch .lead,.pitch .conditions,.demo-label {display:none}
  .header-row {height:146px}
  .identity {width:216px}
  .landing,.hero {height:630px;min-height:0;padding:70px 0 0}
  .hero {padding-top:24px}
  .hero .lead {font-size:24px;max-width:540px;line-height:1.26;margin-top:28px;color:#fff}
  .hero h1 {font-size:100px}
  .intro .tag {display:none}
  .launch {width:88%;gap:18px;grid-template-columns:59fr 41fr}
  .pitch .tag {font-size:18px;letter-spacing:.06em;color:white;margin-bottom:22px}
  .landing h1 {font-size:72px;line-height:1.02}
  .example {transform:translateY(-35px)}
  .demo {width:265px}
  .explorer {width:48vw;min-width:0;top:47%}
  .horizon {bottom:-10%}
`
async function render() {
  const { campaigns } = await import('../src/campaigns.js')
  const base = process.argv[2] || 'http://localhost:5173'
  mkdirSync('public/art/social', { recursive: true })
  const browser = await chromium.launch({ executablePath: process.env.CHROMIUM_PATH })
  try {
    const page = await browser.newPage({ viewport: { width: 1200, height: 630 }, reducedMotion: 'reduce' })
    const covers = new Map()
    for (const item of [null, ...campaigns]) {
      const route = item ? '/' + item.slug + '/' : '/'
      await page.goto(new URL(route, base).href, { waitUntil: 'networkidle' })
      await page.addStyleTag({ content: css + '* {transition:none!important;animation:none!important}' })
      await page.evaluate(async () => {
        await new Promise((done) => requestAnimationFrame(() => requestAnimationFrame(done)))
        await document.fonts.ready
        await Promise.all([...document.querySelectorAll('.landing img,.hero img')].map((i) => i.decode()))
      })
      covers.set(item?.slug || 'codem', await page.screenshot({ type: 'jpeg', quality: 89 }))
    }
    for (const [name, data] of covers) writeFileSync('public/art/social/' + name + '.jpg', data)
  } finally {
    await browser.close()
  }
}
render().catch((error) => {
  console.error(error)
  process.exitCode = 1
})
