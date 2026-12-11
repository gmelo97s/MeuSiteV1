import { icon, tag, play, cta, phone } from './brand.js'

const projects = [
  {
    id: 'bolsa',
    title: 'Bolsa & Verso',
    type: 'Loja de acessórios',
    art: 'lojas',
    desktop: 'bolsa-d',
    mobile: 'bolsa-m',
    color: '#b68464',
    line: 'A cliente monta a sacola. A loja recebe o pedido.',
    detail:
      'A vitrine reúne 57 produtos com busca, detalhes e valores. A cliente escolhe as peças e manda a lista com o total direto para o WhatsApp da loja.',
  },
  {
    id: 'drinks',
    title: 'Mitte',
    type: 'Cardápio digital',
    art: 'bares',
    desktop: 'cardapio-d',
    mobile: 'cardapio-m',
    color: '#9d499f',
    line: 'Quem escolheu o drink acabou de descobrir a porção.',
    detail:
      'Na mesa, o QR Code abre o cardápio. Dá para procurar pelo nome ou explorar por categoria. Cada item sugere outro que combina com ele.',
  },
  {
    id: 'pet',
    title: 'Zoobotica',
    type: 'Pet shop e hotel',
    art: 'pet-shops',
    desktop: 'pet-d',
    mobile: 'pet-m',
    color: '#d87a19',
    line: 'Quanto custa a diária? O tutor já chega sabendo.',
    detail:
      'Banho, passeio, creche e hotel ganharam um catálogo com preços e fotos. O tutor escolhe os cuidados extras e chama a equipe com o pedido montado.',
  },
  {
    id: 'escola',
    title: 'Acqua Fisio Fortunata',
    type: 'Escola de natação',
    art: 'natacao',
    desktop: 'acqua-d',
    mobile: 'acqua-m',
    color: '#348fba',
    line: 'Da primeira visita à primeira aula, sem sair do celular.',
    detail:
      'Um vídeo leva as famílias para dentro da piscina aquecida. Elas conhecem a estrutura, encontram a turma por idade e pedem uma aula experimental pelo WhatsApp.',
  },
  {
    id: 'reservas',
    title: 'Mitte',
    type: 'Reservas de eventos',
    art: 'festa',
    desktop: 'mitte-d',
    mobile: 'aniv-m2',
    color: '#a23661',
    line: 'O aniversário ganha data. A equipe ganha tempo.',
    detail:
      'Seis perguntas curtas organizam a reserva. O aniversariante confere o resumo e a equipe acompanha os pedidos num painel com tudo o que precisa para confirmar.',
  },
]

function recording(file, title) {
  const poster = { 'aniv-m2': 'aniv-m-r', 'pet-m': 'pet-m-r' }[file] || file
  return `<video muted playsinline loop preload="none" poster="/media/${poster}.jpg" data-file="${file}" aria-label="Demonstração de ${title}"></video>`
}

export function portfolio(campaign) {
  const active = projects.find((p) => p.id === campaign?.project) || projects[0]
  return `<section id="projetos" class="work section">
    <div class="wrap">
      <div class="section-heading" data-rise>
        <div>${tag('Projetos selecionados')}<h2>Um clique. E depois<i>?</i></h2><div role="heading" aria-level="1" class="app-title">Projetos</div></div>
        <button class="watch" data-film><span>${play}</span><b>Assistir aos 5 projetos</b><em>Filme</em> <small>00:24</small></button>
      </div>
      <div class="gallery">
        <div class="titles" role="group" aria-label="Escolha um projeto">
          ${projects
            .map(
              (p) => `<button class="project" aria-controls="case-${p.id}" aria-pressed="${p === active}">
            <img src="/art/${p.art}.webp" loading="lazy" alt="" width="65" height="70">
            <span><b>${p.title}</b><small>${p.type}</small></span>${icon('right')}
          </button>`,
            )
            .join('')}
        </div>
        <div class="screen" aria-live="polite">
          ${projects
            .map(
              (
                p,
              ) => `<article id="case-${p.id}" class="case" style="--tint:${p.color}" ${p === active ? '' : 'hidden'}>
            <div class="stage">
              <img class="stage-back" width="587" height="887" loading="lazy" alt="" src="/art/${p.art}.webp">
              <div class="devices">
                <div class="laptop">${recording(p.desktop, p.title + ' no computador')}</div>
                <div class="phone">${recording(p.mobile, p.title + ' no celular')}</div>
              </div>
              <button class="enlarge" aria-label="Ampliar ${p.title}">${icon('expand')}</button>
              <button class="toggle-video" aria-label="Reproduzir demonstração" aria-pressed="false">${play}<span></span></button>
            </div>
            <div class="case-copy">
              <header class="mobile-project"><strong role="heading" aria-level="2">${p.title}</strong><span>${p.type}</span></header>
              <h3>${p.line}</h3>
              <p>${p.detail}</p>
            </div>
          </article>`,
            )
            .join('')}
        </div>
      </div>
    </div>
  </section>`
}

export function directory(campaigns, campaign) {
  return `<section class="directory section" id="solucoes">
    <div class="atlas">
      <div class="wrap section-heading" data-rise>
        <div>${tag('Soluções por segmento')}<h2>Qual é o seu<br> negócio<i>?</i></h2><div role="heading" aria-level="1" class="app-title">Soluções</div></div>
        <form class="finder" role="search" aria-label="Encontrar o seu segmento">
          <label>${icon('search')}<input type="search" maxlength="72" aria-label="Ramo do negócio" placeholder="Ex. pizzaria, salão, dentista…" autocomplete="off" enterkeyhint="go"></label>
          <div class="suggestion" aria-live="polite">
            <a class="match" hidden><span></span> ${icon('up')}</a>
            <a class="another" href="https://wa.me/${phone}" data-brief hidden>Quero um site para outro ramo ${icon('up')}</a>
          </div>
        </form>
        <div class="browse" role="group" aria-label="Ver outros segmentos">
          <button data-prev aria-label="Segmentos anteriores">${icon('left')}</button>
          <button data-next aria-label="Próximos segmentos">${icon('right')}</button>
        </div>
      </div>
      <div class="collection">
        ${campaigns
          .map(
            (
              c,
              i,
            ) => `<a class="poster" href="/${c.slug}/" data-segment="${c.slug}" style="--tint:${c.color};--offset:${i * 10}%">
          <img src="/art/${c.slug}.webp" loading="${campaign ? 'lazy' : 'eager'}" fetchpriority="low" width="587" height="887" alt="">
          <span class="poster-number">/${String(i + 1).padStart(2, '0')}</span>
          <span class="poster-bottom">${c.label} ${icon('up')}</span>
        </a>`,
          )
          .join('')}
      </div>
      <button class="motion-toggle" aria-label="Pausar órbita" aria-pressed="false">${play}<span></span></button>
    </div>
  </section>`
}

const process = [
  [
    'Conte o que você vende.',
    'Mande o nome do negócio, o ramo e, se tiver, o Instagram. Vale até um áudio no WhatsApp explicando o que seu cliente mais pergunta.',
  ],
  [
    'Veja sua marca na tela.',
    'Em até 24 horas você recebe uma prévia grátis no WhatsApp. Abra no celular, teste e diga o que gostaria de mudar.',
  ],
  [
    'Aprove antes de pagar.',
    'Com o valor combinado, a gente ajusta e coloca o site no ar. Você confere tudo funcionando e só paga se aprovar. Sem mensalidade da Codem.',
  ],
]

function diagram(i) {
  const lines = [
    '<path d="M15 81H54M346 81H385"/>' +
      Array.from({ length: 45 }, (_, j) => {
        const h = 7 + Math.abs(Math.sin(j * 0.36) * Math.cos(j * 0.8)) * Math.sin((j / 44) * Math.PI) * 106
        return `<path class="wave" style="animation-delay:-${j * 0.11}s" d="M${68 + j * 6} ${81 - h / 2}v${h}" stroke-width="3"/>`
      }).join(''),
    '<g class="windows">' +
      [0, 1, 2]
        .map(
          (j) =>
            `<g style="--n:${j}"><rect x="119" y="32" width="162" height="98" rx="10" fill="#f5f4f0"/><path d="M119 50H281 M132 41h2m4 0h2m4 0h2 M133 76H195M133 86H180 M133 105H159" /><circle cx="238" cy="89" r="23" fill="var(--accent)" stroke="none"/><ellipse cx="238" cy="89" rx="35" ry="10" transform="rotate(-25 238 89)"/></g>`,
        )
        .join('') +
      '</g>',
    '<g class="approval"><circle cx="200" cy="81" r="49"/><ellipse cx="200" cy="81" rx="100" ry="22" transform="rotate(-17 200 81)"/><circle cx="105" cy="111" r="6" fill="var(--accent)" stroke="none"/></g><circle cx="200" cy="81" r="34" fill="var(--accent)" stroke="none"/><path d="m185 82 10 10 20-23" stroke-width="3" class="mark"/>',
  ]
  return `<svg class="diagram" viewBox="0 0 400 162" fill="none" stroke="currentColor" stroke-linecap="round" stroke-width="1.5" aria-hidden="true">${lines[i]}</svg>`
}

export function steps() {
  return `<section class="process section" id="como-funciona">
    <div class="wrap">
      <div class="section-heading" data-rise>
        <div>${tag('Como funciona')}<h2>O primeiro passo<br>custa zero<i>.</i></h2></div>
        ${cta('Pedir prévia grátis')}
      </div>
      <ol class="process-list" aria-label="Etapas da criação">${process
        .map(
          ([h, p], i) => `
        <li data-rise><span class="eyebrow">0${i + 1} / 03</span>${diagram(i)}<h3>${h}</h3><p>${p}</p></li>`,
        )
        .join('')}
      </ol>
      <div class="step-nav" role="group" aria-label="Escolha uma etapa">
        ${process.map(([name], i) => `<button aria-label="0${i + 1} · ${name}" aria-pressed="${i === 0}">0${i + 1}</button>`).join('')}
      </div>
    </div>
  </section>`
}

const questions = [
  [
    'Quanto custa um site da Codem?',
    'A prévia é grátis. O preço do projeto depende das páginas, funções e integrações que você precisa. Combinamos o valor pelo WhatsApp antes de seguir com a versão final.',
  ],
  [
    'O que eu recebo em 24 horas?',
    'Uma prévia do site com a identidade do seu negócio, para você abrir no celular e avaliar. O prazo para concluir o site depende do que vamos construir juntos.',
  ],
  [
    'E se eu não gostar da prévia?',
    'Você pode pedir ajustes ou parar por aí, sem custo. O pagamento só acontece depois que você aprovar o site no ar.',
  ],
  [
    'Tem mensalidade?',
    'A Codem não cobra mensalidade. Você paga uma vez pelo projeto. Pode ser por Pix, cartão ou parcelado.',
  ],
  [
    'Quem cuida do domínio e da hospedagem?',
    'A Codem configura o endereço do site, a hospedagem e o certificado de segurança. A proposta também inclui a preparação para as buscas do Google (SEO) e a configuração das tags da Meta e do Google Ads. Se você já tem um domínio, podemos usar o seu.',
  ],
  [
    'Meu negócio já está no Instagram. Por que ter site?',
    'Quem chega pelo Instagram nem sempre encontra o preço, o horário ou aquele produto que viu dias atrás. O site organiza essas respostas em um link e leva o cliente direto para o pedido, a reserva ou o orçamento.',
  ],
]

export function faq(campaign) {
  const rows = campaign ? [campaign.faq, ...questions] : questions
  return `<section class="faq section" id="duvidas">
    <div class="wrap questions">
      <div data-rise>
        ${tag('Dúvidas frequentes')}
        <h2>Ficou alguma<br>pergunta<i>?</i></h2>
        <a href="https://wa.me/${phone}" target="_blank" rel="noopener noreferrer"><img src="/media/gui-av.webp" alt="" width="42" height="42" fetchpriority="low">Converse com o Guilherme ${icon('up')}</a>
      </div>
      <div>${rows
        .map(
          ([q, a]) => `<details name="duvidas">
        <summary>${q} ${icon('plus')}</summary><p>${a}</p>
      </details>`,
        )
        .join('')}</div>
    </div>
  </section>`
}

export function film() {
  return `<dialog class="film" aria-label="Showreel da Codem">
    <div>
      <button class="close-film" aria-label="Fechar vídeo">${icon('close')}</button>
      <video controls playsinline preload="none" aria-label="Cinco projetos da Codem" aria-describedby="transcricao" src="/media/codem-reel.mp4"></video>
      <details><summary>Transcrição ${icon('chevron')}</summary>
        <p id="transcricao">Música instrumental. Um clique. E depois? Bolsa &amp; Verso. A escolha vira pedido. Mitte. O drink pede uma porção. Zoobotica Pet Shop. O tutor escolhe a diária. Acqua Fisio Fortunata. O aluno marca a primeira aula. Mitte. A festa ganha uma data. E no seu site? Codem. Peça sua prévia grátis.</p>
      </details>
    </div>
  </dialog>`
}

export function night() {
  return `<section class="night" id="a-noite" aria-label="Uma compra depois do expediente">
    <div class="late">
      <img src="/art/noite.webp" alt="" class="city" width="1672" height="941" loading="lazy">
      <div class="wrap">
        <div class="story">
          ${tag('São Paulo &nbsp; / &nbsp; 23h47')}
          <h2>Sua loja fechou.<br>Sua cliente, não<i>.</i></h2>
          <div class="versions" aria-live="polite">
            <p>A Júlia viu uma bolsa no seu Instagram. Pra saber quanto custa e quais cores tem, precisa esperar você acordar.</p>
            <p hidden>No seu site, a Júlia viu o preço, conferiu as medidas e escolheu a cor. Olha a mensagem que espera por você de manhã.</p>
          </div>
          <div class="compare" role="group" aria-label="Comparar a experiência de compra">
            <button aria-pressed="true">Sem site</button>
            <button aria-pressed="false">Com a Codem</button>
          </div>
        </div>
        <div class="notification" aria-live="polite">
          <div class="note">
            <img src="/art/lojas.webp" alt="" width="50" height="50" loading="lazy">
            <div><strong>Júlia</strong><time>23:47</time>
              <p>Oi! Quanto custa essa bolsa? Tem marrom?</p>
            </div>
          </div>
          <div class="note" hidden>
            <img src="/art/lojas.webp" alt="" width="50" height="50" loading="lazy">
            <div><strong>Júlia</strong><time>23:49</time>
              <p>Oi! Quero a Bolsa Lua na cor café. Vocês entregam na Bela Vista?</p>
            </div>
          </div>
          <small>Conversa ilustrativa</small>
        </div>
      </div>
    </div>
  </section>`
}
