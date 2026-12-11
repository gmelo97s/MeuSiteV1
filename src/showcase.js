import { icon, tag, cta } from './brand.js'

// Only the example for the current business is rendered in its HTML.
// Each scene can pick a different detail photograph and focal point.
const demos = {
  bares: {
    title: 'Hoje é noite<br>de quê?',
    copy: 'O link que vai pro grupo já pode levar a programação, o preço e o clima da noite. Escolha o motivo do brinde.',
    mark: 'M3 16Q3 8 12 2Q10 10 16 12L19 7Q24 21 12 22Q3 22 3 16ZM8 16L12 13L15 18',
    question: 'Qual é o plano?',
    action: 'Quero isso no meu bar',
    views: [
      [
        'Drinks',
        'Noite Cítrica',
        'Sexta, 21h · DJ no terraço',
        'Dois drinques autorais por R$ 56 até as 22h.',
        0,
      ],
      [
        'Show',
        'Jazz ao vivo',
        'Quinta, 20h · Salão principal',
        'Trio de jazz e mesas perto do palco. Couvert de R$ 18 por pessoa.',
        1,
      ],
      [
        'Aniversário',
        'Mesa da festa',
        'Sábado, 19h · Mezanino',
        'Mesa para 8 a 12 pessoas. Pode trazer o bolo e a gente cuida das velas.',
        2,
      ],
    ],
  },
  lojas: {
    title: '“Mas será<br>que cabe?”',
    copy: 'Uma foto bonita faz a cliente parar. A foto de dentro da bolsa mostra se ela pode deixar a carteira grande em casa.',
    question: 'O que você quer ver?',
    action: 'Quero uma vitrine assim',
    mark: 'M2 21L12 3L22 21M7 21L17 12M8 12L17 21M10 21H22',
    views: [
      [
        'Por dentro',
        'Cabe na Lua',
        'O essencial, à mão',
        'Celular, chaves e uma carteira compacta. O bolso interno guarda os itens pequenos.',
        2,
      ],
      [
        'Acabamento',
        'Nos detalhes',
        'Couro natural · Metal dourado',
        'A costura acompanha a curva da alça. A fivela permite regular a altura.',
        1,
      ],
      [
        'Tamanho',
        'Bolsa Lua',
        '26 × 18 cm · R$ 389',
        'Meça seu item favorito e compare. Uma agenda grande fica de fora.',
        0,
      ],
    ],
  },
  beleza: {
    title: 'Do espelho<br>à agenda.',
    copy: 'Ligue cada foto do seu salão a um horário de verdade. A cliente vê o resultado e descobre se dá tempo de se arrumar pra festa.',
    question: 'Que horas você consegue chegar?',
    action: 'Quero isso no meu salão',
    mark: 'M12 22C12 11 2 18 2 7Q12 7 12 22Q12 7 22 7C22 18 12 11 12 22ZM12 14Q5 6 12 2Q19 6 12 14Z',
    views: [
      [
        '16h30',
        'Ondas leves',
        'Escova · A partir de R$ 90',
        'Pronta por volta de 17h20. Sobram 1h40 até a festa das 19h.',
        1,
      ],
      [
        '17h30',
        'Volume natural',
        'Escova · A partir de R$ 90',
        'Pronta por volta de 18h20. Você tem 40 minutos para chegar à festa.',
        0,
        17,
      ],
      [
        '18h15',
        'Melhor antecipar',
        'A festa começa às 19h',
        'A escova leva cerca de 50 minutos. Escolha um horário mais cedo para sair com calma.',
        2,
      ],
    ],
  },
  clinicas: {
    title: 'Antes da<br>primeira visita.',
    copy: 'Uma foto da equipe e uma orientação de chegada podem resolver duas dúvidas antes mesmo de o paciente ligar.',
    question: 'O que você gostaria de saber?',
    action: 'Quero isso na minha clínica',
    mark: 'M8 8V6a4 4 0 0 1 8 0v2h2a4 4 0 0 1 0 8h-2v2a4 4 0 0 1-8 0v-2H6A4 4 0 0 1 6 8ZM8 8h8v8H8Z',
    views: [
      [
        'Equipe',
        'Clínica geral',
        'Vila Mariana · Presencial',
        'A equipe atende adultos de segunda a sexta. A recepção confirma o horário pelo WhatsApp.',
        1,
        12,
      ],
      [
        'Convênio',
        'Antes de marcar',
        'Particular e planos de saúde',
        'Aceitamos os planos Horizonte Essencial e Horizonte Plus. Para consultas particulares, emitimos recibo para reembolso.',
        0,
        10,
      ],
      [
        'Acesso',
        'Chegando à Aura',
        '2º andar · Sala 204',
        'Entre pelo portão lateral. Há uma rampa até a recepção e elevador para o consultório.',
        2,
      ],
    ],
  },
  academias: {
    title: 'Um treino que<br>cabe no dia.',
    copy: 'Todo mundo quer saber se vai dar tempo. Sua grade pode mostrar até a hora em que o aluno já estará livre.',
    question: 'Quando você pode treinar na segunda?',
    action: 'Quero mostrar meus treinos',
    mark: 'M1 13H6L9 3L13 21L17 8L19 13H23',
    views: [
      [
        '07h',
        'Funcional',
        '07h00 – 07h45 · Turma iniciante',
        'Treino em grupo antes do trabalho. Traga água e chegue 10 minutos antes para conhecer o professor.',
        1,
        18,
      ],
      [
        '12h',
        'Funcional em circuito',
        '12h00 – 12h45 · Sala de pesos',
        'Estações de força e mobilidade no intervalo do almoço. Há chuveiros e armários no vestiário.',
        2,
      ],
      [
        '19h',
        'Funcional com pesos',
        '19h00 – 19h45 · Todos os níveis',
        'Para fechar o dia. Na primeira aula, o professor ajusta as cargas com você.',
        0,
        15,
      ],
    ],
  },
  escolas: {
    title: 'Será que vou<br>acompanhar?',
    copy: 'Deixe o aluno experimentar uma pergunta da aula. A resposta dele ajuda a escolher a primeira turma.',
    question: '“What did you do last weekend?”',
    action: 'Quero apresentar minhas aulas',
    mark: 'M3 10Q3 3 12 3T21 10Q21 18 12 18L5 22L6 16Q3 14 3 10ZM8 9V12M12 8V12M16 9V12',
    views: [
      [
        'Não entendi',
        'Primeiros passos',
        'Terça, 19h · Básico',
        '“O que você fez no fim de semana passado?” Aqui você começa com frases curtas e apoio em português.',
        1,
        20,
      ],
      [
        'Entendi, mas travei',
        'Papo guiado',
        'Quarta, 20h · Intermediário',
        'Tente completar “I went to…” com um lugar. A turma pratica respostas em duplas, com ajuda do professor.',
        2,
        20,
      ],
      [
        'Sei responder',
        'Clube de conversa',
        'Sábado, 10h · Conversação',
        'Agora conte a melhor parte do passeio. A turma conversa em inglês sobre situações do dia a dia.',
        0,
        15,
      ],
    ],
  },
  'pet-shops': {
    title: 'O dia dele,<br>passo a passo.',
    copy: 'O tutor quer saber o que acontece depois que entrega a guia. Mostre os cuidados, os preços e a hora de buscar.',
    question: 'Que parte da rotina você quer conhecer?',
    action: 'Quero mostrar meu pet shop',
    mark: 'M6 15Q12 5 18 15Q23 23 12 20Q1 23 6 15ZM4 8a1.8 2.5 0 1 1-.01 0M9 3a1.8 2.5 0 1 1-.01 0M15 3a1.8 2.5 0 1 1-.01 0M20 8a1.8 2.5 0 1 1-.01 0',
    views: [
      [
        'Banho',
        'Hora da espuma',
        '09h00 · A partir de R$ 65',
        'Banho, secagem e corte de unhas. O valor depende do porte e da pelagem.',
        1,
      ],
      [
        'Recreação',
        'Patas na grama',
        '10h30 · Creche opcional',
        'No quintal, um monitor acompanha grupos por perfil. É preciso agendar a adaptação e levar a carteirinha de vacinação.',
        2,
      ],
      [
        'Saída',
        'Pronto pra voltar',
        '11h30 · Encontro na recepção',
        'A equipe avisa quando terminar e entrega um resumo de como foi a manhã.',
        0,
        25,
      ],
    ],
  },
  imobiliarias: {
    title: 'De cômodo<br>em cômodo.',
    copy: 'A cozinha tem ilha? A sala abre pro jardim? Mostre a casa na ordem que interessa a cada comprador.',
    question: 'Por onde você quer começar a visita?',
    action: 'Quero apresentar meus imóveis',
    mark: 'M2 21V10L12 2L22 10V21H16V12H9V21ZM9 21H16M12 2V12',
    views: [
      [
        'Sala',
        'Estar integrado',
        'Casa Horizonte · 320 m²',
        'Portas de vidro de ponta a ponta ligam a sala à área verde. A luz entra pelos dois lados.',
        1,
      ],
      [
        'Cozinha',
        'Cozinha com ilha',
        'Marcenaria sob medida',
        'Bancada para preparar o jantar de frente para o jardim. A mesa fica logo ao lado.',
        2,
      ],
      [
        'Fachada',
        'Alto de Pinheiros',
        '3 suítes · 2 vagas',
        'Dois andares, jardim e duas vagas na garagem. A visita pode ser agendada também no sábado.',
        0,
      ],
    ],
  },
  servicos: {
    title: 'Toda foto tem<br>um contexto.',
    copy: 'Uma pessoa quer trocar a foto do perfil. Outra precisa fotografar a empresa inteira. Seu portfólio pode fazer o primeiro orçamento.',
    question: 'Quantas pessoas serão fotografadas?',
    action: 'Quero um portfólio assim',
    mark: 'M2 9V2H9M15 2H22V9M22 15V22H15M9 22H2V15M17 12a5 5 0 1 0-10 0a5 5 0 1 0 10 0Z',
    views: [
      [
        'Só eu',
        'Retrato individual',
        '45 min · R$ 450',
        'Sessão no estúdio com direção de pose e cinco retratos tratados. Você escolhe as fotos favoritas.',
        1,
        13,
      ],
      [
        'Até 4',
        'Equipe pequena',
        '2 horas · R$ 1.200',
        'Montagem na empresa, três retratos de cada pessoa e uma foto do grupo. Para quatro pessoas, sai por R$ 300 cada.',
        2,
        5,
      ],
      [
        '5 ou mais',
        'Dia de retratos',
        'Sob consulta · Na empresa',
        'A equipe leva luz e fundo. O orçamento leva em conta o endereço, o número de pessoas e os turnos.',
        0,
        25,
      ],
    ],
  },
}

export function showcase(c) {
  const { title, copy, question, views, action, mark } = demos[c.slug]
  const symbol = `<svg class="icon" viewBox="0 0 24 24" aria-hidden="true"><path d="${mark}"/></svg>`
  return `<section id="por-dentro" aria-labelledby="peek-title" class="peek peek-${c.slug}" style="--tone:${c.color}">
    <div class="wrap">
      <div class="peek-head" data-rise>
        ${tag('Experimente como cliente')}
        <h2 id="peek-title">${title.slice(0, -1)}<i>${title.at(-1)}</i></h2>
        <p>${copy}</p>
      </div>
      <div class="peek-choice">
        <fieldset><legend>${question}</legend>
          <div>${views
            .map(
              ([label], i) => `<label>
            <input type="radio" name="explore" value="${i}" ${i === 0 ? 'checked' : ''}>
            <span>${label}</span>
          </label>`,
            )
            .join('')}</div>
        </fieldset>
      </div>
      <div class="album">
        <div class="album-stack">
          ${views
            .map(
              (
                [label, heading, meta, detail, id, focus = 50],
                i,
              ) => `<div class="album-page" data-level="${i}" aria-hidden="true">
            <img alt="" loading="lazy" decoding="async" src="/art/${id ? 'detalhes/' + c.slug + '-' + id : c.slug}.webp" style="object-position:50% ${focus}%">
            <b class="album-sign">${symbol}${c.brand}</b>
            <div class="album-title"><b>${heading}</b><span>${meta}</span></div>
          </div>`,
            )
            .join('')}
        </div>
        <div class="album-bar">
          <button aria-label="Imagem anterior" data-step="-1">${icon('left')}</button>
          <span><strong>01</strong> / 03</span>
          <button aria-label="Próxima imagem" data-step="1">${icon('right')}</button>
        </div>
      </div>
      <div class="peek-end">
        <div role="status" aria-live="polite" aria-atomic="true">${views.map(([, heading, meta, detail], i) => `<p ${i ? 'hidden' : ''}><span>${heading}. ${meta}. </span>${detail}</p>`).join('')}</div>
        ${cta(action)}
        <small>Demonstração com marca fictícia</small>
      </div>
    </div>
  </section>`
}
