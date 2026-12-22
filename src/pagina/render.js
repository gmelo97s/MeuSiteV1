import { logo, simbolo, icone, formaC, formaD } from '../util/marca.js'
import { letraO, elo, anel } from '../util/forma.js'
import { ramos, porSlug, oficios, endereco, medidas, larguraNoO } from '../dados/ramos.js'
import { projetos } from '../dados/projetos.js'
import { numeros } from '../dados/fontes.js'
import { perguntas } from '../dados/perguntas.js'
import { precos, telefone } from '../dados/precos.js'
import { mini, seguro } from './mini.js'

const zap = (t) => `https://wa.me/${telefone}?text=${encodeURIComponent(t)}`
const pedidoPadrao = 'Pode mandar o link da minha prévia! Meu negócio é '
const cta = (texto = 'Quero ver o meu site', classe = '') =>
  `<a class="botao ${classe}" href="${zap(pedidoPadrao)}" data-pedido target="_blank" rel="noopener"><span>${texto}</span><i>${icone.enviar}</i></a>`

const topo = () => `
<a class="pular" href="#projetos">Ir para os projetos</a>
<header class="topo">
  <a class="topo-logo" href="/" aria-label="Codem, página inicial">${logo({ pequeno: true })}</a>
  <nav aria-label="Principal"><a href="#projetos">Projetos</a><a href="#preco">Preço</a><a href="#perguntas">Perguntas</a></nav>
  ${cta('Quero ver o meu site', 'mini-cta')}
</header>`

function historia(r, ramoFixo) {
  const nome = r.nome
  const lista = ramoFixo ? [{ foto: r.capa, foco: r.foco, nome, ramo: r.slug, alt: r.rotulo }].concat(oficios.filter((o) => o.foto !== r.capa)) : oficios
  const c = formaC(34)
  const d = formaD(34)
  return `
<section class="historia" id="inicio" data-tema="claro">
  <div class="palco">
    <div class="abertura" aria-hidden="true">${logo()}</div>
    <h1 class="frase" aria-label="Você é bom no que faz.">
      <span class="f1" aria-hidden="true"><span>Você é</span></span>
      <span class="f2" aria-hidden="true"><span class="fb">b</span><span class="vaga"><img src="${lista[0].foto}"${medidas(lista[0].foto) ? ` srcset="${medidas(lista[0].foto)}" sizes="${larguraNoO}"` : ''} alt="" width="900" height="1350" fetchpriority="high"></span><span class="fm">m</span></span>
      <span class="f3" aria-hidden="true"><span>no que faz.</span></span>
    </h1>
    <div class="anel" aria-hidden="true"></div>
    <div class="portal" aria-hidden="true">
      <picture class="noite"><source media="(max-width: 899px)" srcset="/fotos/noite-m.webp"><img src="/fotos/noite.webp" alt="" width="1672" height="941" decoding="async" fetchpriority="low"></picture>
      <div class="oficios" data-lista='${JSON.stringify(lista.map(({ foto, foco, nome, ramo }) => ({ foto, foco, nome, ramo })))}'></div>
    </div>
    <div class="convite">
      <p class="convite-p">${ramoFixo ? `<span>${r.frase}</span> ` : ''}<span>Seu link mostra isso?</span></p>
      <a class="elo-caixa" href="${zap(pedidoPadrao)}" data-nomear><span class="so-leitor">Escrever o nome do meu negócio. Exemplo: </span><span class="elo-texto" data-elo>${endereco(nome)}</span><span class="elo-fim">.com.br</span><i>${icone.enviar}</i></a>
      <p class="elo-ajuda">Escreva o nome do seu negócio.</p>
    </div>

    <div class="conversa">
      <h2 class="legenda" tabindex="-1">Alguém pediu uma indicação.</h2>
      <ol class="grupo" aria-label="Conversa em um grupo">
        <li><b data-t="quem">Bia</b><span data-t="pergunta">${r.pergunta}</span></li>
        <li><b>Cris</b><span><strong data-t="nome">${seguro(nome)}</strong>! <span data-t="tempo">${r.tempo}</span></span></li>
        <li><b>Rô</b><span data-t="apoio">${r.apoio}</span></li>
      </ol>
      <div class="direta">
        <p class="direta-aviso">Aí chega para você:</p>
        <p class="balao"><b data-t="quem">Bia</b><span>Oi! A Cris me indicou você. Tem link?</span></p>
        <p class="escrevendo"><span class="escrita">Tem, mas não repara</span><i class="cursor"></i></p>
      </div>
    </div>

    <div class="virada">
      <p class="so-leitor">Tem, mas não repara. Com o risco, vira: tem, repara.</p>
      <p class="fala" aria-hidden="true"><span class="f-tem">Tem,</span><span class="f-nao"><s>mas não</s><i class="risco"></i></span><span class="f-repara">repara.</span></p>
      <div class="envio" aria-hidden="true"><i class="envio-botao">${icone.enviar}</i></div>
      <div class="cartao-link">
        <img src="${r.capa}" data-t="capa" alt="" width="900" height="1350" fetchpriority="low" decoding="async" style="object-position:${r.foco}">
        <p><strong data-t="nome">${seguro(nome)}</strong><span data-t="cartao">${r.cartao}</span><em><span data-t="endereco">${endereco(nome)}</span>.com.br</em></p>
      </div>
    </div>

    <div class="portas">
      <h2>Um link.<br>Dois tipos de cliente.</h2>
      <div class="abas" role="group" aria-label="Escolha quem está abrindo o link"><button type="button" data-porta="nova" aria-pressed="true">Primeira vez</button><button type="button" data-porta="cliente" aria-pressed="false">Já é cliente</button></div>
      <div class="diagrama">
        <div class="lado lado-c" data-porta="cliente"><svg viewBox="0 0 ${c.w} 100" aria-hidden="true"><path d="${c.d}" fill="currentColor"/></svg><p><b>Quem já é cliente</b><span data-t="cliente">${r.cliente}</span></p></div>
        <div class="aparelho" aria-hidden="true"><div class="aparelho-tela" data-mini>${mini(r, nome)}</div></div>
        <div class="lado lado-d" data-porta="nova"><svg viewBox="0 0 ${d.w} 100" aria-hidden="true"><path d="${d.d}" fill="currentColor"/></svg><p><b>Quem ainda não conhece</b><span data-t="nova">${r.nova}</span></p></div>
      </div>
    </div>
  </div>
</section>`
}

function cem() {
  let s = ''
  for (let i = 0; i < 100; i++) s += `<i style="--c:${i % 10};--l:${Math.floor(i / 10)}"></i>`
  return s
}

const dados = () => `
<section class="dados" id="numeros" data-tema="claro">
  <div class="palco">
    <h2 class="so-leitor">Por que o link importa, em três números</h2>
    <div class="dados-texto">
      ${numeros
        .map(
          (x, i) => `<div class="dado" data-dado="${i}"><p><span class="dado-de">De cada 100 ${x.grupo},</span><strong>${x.valor}</strong><span class="dado-frase">${x.frase}</span></p><small>${x.fonte}</small></div>`,
        )
        .join('')}
      <p class="dados-fim"><span>Quem tem link</span> <span>sai na frente.</span></p>
    </div>
    <div class="cem" aria-hidden="true">${cem()}</div>
    <div class="cortina" aria-hidden="true"></div>
  </div>
</section>`

const video = (p, t) =>
  `<video muted playsinline loop preload="none" style="--capa:url(/telas/${p.id}-${t}.webp)" data-src="/telas/${p.id}-${t}.mp4" aria-label="Gravação do site ${seguro(p.nome)}"></video>`

const secProjetos = () => `
<section class="projetos" id="projetos" data-tema="escuro">
  <h2>Pode reparar.</h2>
  <div class="parede" role="group" aria-label="Projetos. Arraste ou use as setas." tabindex="0">
    <div class="parede-mundo">
      ${projetos.map((p, i) => `<figure class="tela-p" data-i="${i}"><div class="tela-d">${video(p, 'd')}</div><div class="tela-m">${video(p, 'm')}</div></figure>`).join('')}
    </div>
  </div>
  <div class="ficha">
    <button type="button" class="seta" data-anda="-1" aria-label="Projeto anterior">${icone.esquerda}</button>
    <ul>${projetos
      .map(
        (p, i) => `<li data-i="${i}"${i ? '' : ' data-ativo'}><h3>${p.nome}</h3><p>${p.linha}</p>${p.abrir ? `<a href="${p.abrir}" target="_blank" rel="noopener">Abrir o link</a>` : `<span class="ficha-tipo">${p.tipo}</span>`}</li>`,
      )
      .join('')}</ul>
    <button type="button" class="seta" data-anda="1" aria-label="Próximo projeto">${icone.direita}</button>
  </div>
  <div class="provas">
    <div class="prova prova-volta">
      <div class="prova-fig" aria-hidden="true"><img src="/telas/reservas-m-p.webp" alt="" width="360" height="827" loading="lazy"><svg viewBox="0 0 120 60"><path d="M4 44C30 8 86 6 112 34" fill="none" stroke="currentColor" stroke-width="3" pathLength="100"/><path d="m98 34 15 1 1-16" fill="none" stroke="currentColor" stroke-width="3" pathLength="100"/></svg><img src="/telas/cardapio-m-p.webp" alt="" width="360" height="827" loading="lazy"></div>
      <p>O Mitte começou pelas reservas. Depois veio o cardápio.</p>
    </div>
    <div class="prova prova-endereco">
      <div class="prova-fig" aria-hidden="true"><s>nenhum site no ar</s><em>acquafisiofortunata.com.br</em></div>
      <p>A Acqua Fisio não tinha site. Hoje tem endereço próprio.</p>
    </div>
    <div class="prova prova-tempo" hidden>
      <div class="prova-fig" aria-hidden="true"><b><span data-tempo>1,0</span>s</b></div>
      <p>Foi o que esta página levou para aparecer na sua tela.</p>
    </div>
  </div>
</section>`

const comparar = () => `
<section class="comparar" id="antes-depois" data-tema="claro">
  <h2><span>O mesmo hambúrguer.</span> <span>Outro link.</span></h2>
  <p class="comparar-nota">Demonstração da Codem</p>
  <div class="comparar-fone">
    <div class="comparar-tela">
      <img class="comp-antes" src="/telas/pdf.webp" alt="Cardápio em PDF, aberto no celular" width="540" height="1169" loading="lazy">
      <div class="comp-depois"><img src="/telas/hamb-m.webp" alt="O mesmo cardápio em um site" width="540" height="1169" loading="lazy"><video muted playsinline loop preload="none" data-src="/telas/hamb-m.mp4" aria-hidden="true"></video></div>
      <div class="comp-linha" aria-hidden="true"><i>${icone.esquerda}${icone.direita}</i></div>
      <input type="range" min="0" max="100" value="50" aria-label="Comparar o PDF com o site">
    </div>
  </div>
</section>`

const passos = () => `
<section class="passos" id="como-funciona" data-tema="claro">
  <div class="palco">
    <h2>Primeiro você vê.<br>Depois decide.</h2>
    <div class="relogio" aria-hidden="true">
      <svg class="relogio-anel" viewBox="0 0 100 128"><path class="trilho" d="${elo(5, 5, 90, 118)}"/><path class="volta" pathLength="1000" d="${elo(5, 5, 90, 118)}"/></svg>
      <div class="relogio-dentro">
        <div class="cena-audio">${Array.from({ length: 23 }, (_, i) => `<i style="--h:${(18 + 82 * Math.abs(Math.sin(i * 1.7) * Math.cos(i * 0.45))).toFixed(0)}%;--i:${i}"></i>`).join('')}</div>
        <div class="cena-obra"><img src="/fotos/costureira-p.webp" alt="" loading="lazy" width="480" height="720"><i></i><i></i><i></i><i></i></div>
        <div class="cena-link"><i class="envio-botao">${icone.enviar}</i></div>
      </div>
      <b class="relogio-hora"><span data-hora>0</span>h</b>
      <span class="relogio-rs">R$</span>
    </div>
    <ol class="passos-lista">
      <li><h3>Você manda um áudio.</h3><p>Nome, ramo e Instagram. Do seu jeito.</p></li>
      <li><h3>A gente monta.</h3><p>Com a cara do seu negócio.</p></li>
      <li><h3>O link chega.</h3><p>Em até 24 horas, no seu WhatsApp.</p></li>
      <li><h3>Gostou? Vai para o ar.</h3><p>Não gostou? Custou R$ 0.</p></li>
    </ol>
  </div>
</section>`

const secRamos = (r) => `
<section class="ramos" id="ramos" data-tema="claro">
  <h2>Qual é o seu?</h2>
  <div class="pilulas">
    ${ramos
      .map(
        (x) => `<button type="button" class="pilula" value="${x.slug}" aria-pressed="${x.slug === r.slug}"><img src="/ramos/${x.slug}.webp" alt="" width="587" height="887" loading="lazy" decoding="async"><span class="pilula-nome">${x.rotulo}</span><span class="pilula-frase">${x.frase}</span></button>`,
      )
      .join('')}
  </div>
  <p class="ramos-acao">${cta('Quero ver o meu site')}</p>
</section>`

const zero = letraO({ largura: 0.6, altura: 0.735, traco: 0.115, classe: 'zero' })
const preco = () => `
<section class="preco" id="preco" data-tema="claro">
  <h2>Quanto custa mandar um link assim?</h2>
  <div class="preco-par">
    <article class="plano plano-mes">
      <h3>Por mês</h3>
      <p class="so-leitor">R$ ${precos.mes} por mês</p>
      <p class="valor" aria-hidden="true"><small>R$</small><span data-conta="${precos.mes}">${precos.mes}</span></p>
      <div class="trinta">${Array.from({ length: 30 }, () => '<i></i>').join('')}<p>Menos de R$ 3 por dia.</p></div>
      <p>Sem taxa para criar. O site fica no ar enquanto você assina.</p>
      ${cta('Quero por mês').replace('data-pedido', 'data-pedido="mes"')}
    </article>
    <article class="plano plano-seu">
      <h3>Seu de vez</h3>
      <p class="so-leitor">A partir de R$ ${precos.compra}, uma vez só</p>
      <p class="valor" aria-hidden="true"><small>a partir de R$</small><span>8${zero}${zero}</span></p>
      <p>Você paga uma vez e o site é seu. O valor final depende das páginas e dos recursos.</p>
      ${cta('Quero que seja meu', 'contorno').replace('data-pedido', 'data-pedido="compra"')}
    </article>
  </div>
  <p class="preco-nos-dois"><b>Nos dois:</b> endereço do site, hospedagem, segurança, preparação para o Google e códigos para anunciar na Meta e no Google.</p>
</section>`

const secPerguntas = () => `
<section class="perguntas" id="perguntas" data-tema="claro">
  <div class="perguntas-topo"><h2>Pode perguntar.</h2><p><img src="/marca/guilherme.webp" alt="Guilherme" width="160" height="160" loading="lazy">Quem faz e quem responde sou eu, Guilherme, de Santo André.</p></div>
  <div class="papo">
    <div class="papo-fio" aria-live="polite"></div>
    <div class="papo-opcoes">${perguntas.map(([q, a]) => `<details><summary>${q}</summary><p>${a}</p></details>`).join('')}</div>
  </div>
</section>`

const fim = (r) => `
<section class="fim" id="fim" data-tema="claro">
  <div class="palco">
    <p class="fim-antes">Hoje alguém vai pedir o seu link.</p>
    <h2 class="fim-frase" aria-label="Pode mandar o link."><span aria-hidden="true">Pode</span> <span aria-hidden="true">mandar</span> <span aria-hidden="true" class="fim-linha"><span class="fim-vaga"></span><span class="fim-link">link.</span></span></h2>
    <div class="fim-anel" aria-hidden="true"></div>
    <div class="fim-foto" aria-hidden="true"><img src="${r.capa}" data-t="capa" alt="" loading="lazy" width="900" height="1350" style="object-position:${r.foco}"></div>
    <div class="fim-acao">${cta('Quero ver o meu site', 'grande')}<p>Prévia grátis em até 24 horas. Você só paga se aprovar.</p></div>
  </div>
</section>`

const rodape = () => `
<footer class="rodape">
  <div class="rodape-logo" aria-label="Codem" role="img">${logo()}</div>
  <p class="rodape-frase">Sites para quem é bom no que faz.</p>
  <p class="rodape-contato"><a href="${zap('Oi, Guilherme!')}" target="_blank" rel="noopener">(11) 93765-4207</a><button type="button" data-rever>Rever a abertura</button></p>
  <p class="rodape-notas">Nomes, endereços, horários e valores das demonstrações são exemplos. As fotos de pessoas são ilustrativas. Números: ${numeros.map((n) => n.fonte).join(' ')}</p>
</footer>`

const nomear = () => `
<dialog class="nomear" aria-labelledby="nomear-titulo">
  <form method="dialog" novalidate>
    <button class="fechar" type="button" data-fechar aria-label="Fechar">${icone.fechar}</button>
    <h2 id="nomear-titulo"><label for="nomear-nome">Como chama o seu negócio?</label></h2>
    <input id="nomear-nome" name="nome" type="text" autocomplete="organization" autocapitalize="words" spellcheck="false" maxlength="40" enterkeyhint="go" placeholder="Barbearia do Zé">
    <p class="nomear-link" aria-hidden="true"><span></span>.com.br</p>
    <fieldset><legend>Qual é o ramo?</legend><div>${ramos.map((x) => `<label><input type="radio" name="ramo" value="${x.slug}"><span>${x.rotulo}</span></label>`).join('')}</div></fieldset>
    <button class="botao grande" type="submit"><span>Ver a minha história</span><i>${icone.enviar}</i></button>
  </form>
</dialog>`

const pedido = () => `
<dialog class="pedido" aria-labelledby="pedido-titulo">
  <form method="dialog" novalidate>
    <button class="fechar" type="button" data-fechar aria-label="Fechar">${icone.fechar}</button>
    <h2 id="pedido-titulo">Seu site, para você ver antes.</h2>
    <label>Nome do negócio<input name="nome" autocomplete="organization" maxlength="60" required></label>
    <label>Ramo<select name="ramo"><option value="">Escolha</option>${ramos.map((x) => `<option value="${x.slug}">${x.rotulo}</option>`).join('')}<option value="outro">Outro</option></select></label>
    <label>Instagram, se tiver<input name="insta" placeholder="@" autocomplete="off" autocapitalize="none" spellcheck="false" maxlength="60"></label>
    <p class="pedido-balao" aria-live="polite"></p>
    <a class="botao grande" target="_blank" rel="noopener" href="${zap(pedidoPadrao)}"><span>Enviar no WhatsApp</span><i>${icone.enviar}</i></a>
    <p class="pedido-nota">Abre o seu WhatsApp com a mensagem pronta. Nada fica guardado aqui.</p>
  </form>
</dialog>`

export function corpo(ramoSlug) {
  const r = porSlug(ramoSlug) || porSlug('beleza')
  return `${topo()}<main>${historia(r, Boolean(ramoSlug))}${dados()}${secProjetos()}${comparar()}${passos()}${secRamos(r)}${preco()}${secPerguntas()}${fim(r)}</main>${rodape()}${nomear()}${pedido()}`
}

export function cabeca(ramoSlug, origem = '') {
  const r = ramoSlug && porSlug(ramoSlug)
  const titulo = r ? `Site para ${r.rotulo.toLowerCase()} | Codem` : 'Codem | Sites para quem é bom no que faz'
  const desc = r
    ? `${r.frase} Seu link mostra isso? Veja o seu site pronto no celular antes de pagar. Prévia grátis em até 24 horas.`
    : `Veja o seu site pronto no celular antes de pagar. Prévia grátis em até 24 horas. A partir de R$ ${precos.mes} por mês.`
  const url = origem + '/' + (r ? r.slug + '/' : '')
  const capa = r ? r.capa : oficios[0].foto
  const dadosEstruturados = {
    '@context': 'https://schema.org', '@type': 'ProfessionalService', name: 'Codem', slogan: 'Sites para quem é bom no que faz.', url: origem + '/', image: origem + '/marca/og.jpg',
    telephone: '+' + telefone, areaServed: 'BR', address: { '@type': 'PostalAddress', addressLocality: 'Santo André', addressRegion: 'SP', addressCountry: 'BR' }, priceRange: `R$ ${precos.mes} por mês ou a partir de R$ ${precos.compra}`,
  }
  return `<title>${titulo}</title>
<meta name="description" content="${desc}">
<link rel="canonical" href="${url}">
<meta property="og:type" content="website"><meta property="og:locale" content="pt_BR"><meta property="og:site_name" content="Codem">
<meta property="og:title" content="${r ? r.frase + ' Seu link mostra isso?' : 'Você é bom no que faz. Seu link mostra isso?'}"><meta property="og:description" content="${desc}">
<meta property="og:url" content="${url}"><meta property="og:image" content="${origem}/marca/og${r ? '-' + r.slug : ''}.jpg"><meta property="og:image:width" content="1200"><meta property="og:image:height" content="630"><meta property="og:image:alt" content="Você é bom no que faz.">
<meta name="twitter:card" content="summary_large_image">
<link rel="preload" as="font" type="font/woff2" href="/fontes/geist.woff2" crossorigin>
<link rel="preload" as="image" href="${capa}"${medidas(capa) ? ` imagesrcset="${medidas(capa)}" imagesizes="${larguraNoO}"` : ''} fetchpriority="high">
<script type="application/ld+json">${JSON.stringify(dadosEstruturados)}</script>`
}
export { simbolo, anel }
