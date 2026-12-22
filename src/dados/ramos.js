// Os dez ramos. Cada um conta a mesma história com as palavras do próprio negócio.
// Nomes, valores e horários são exemplos. Fotos das pessoas: banco de imagens.
export const ramos = [
  {
    slug: 'restaurantes', rotulo: 'Restaurantes', dito: 'restaurante', nome: 'Brasa da Lúcia',
    frase: 'Sua comida faz o cliente voltar.',
    pergunta: 'Alguém indica um lugar bom pra comer hoje?', tempo: 'Como lá há 8 anos.', apoio: 'O prato da casa é imperdível.',
    cartao: 'Cardápio, preços e entrega no bairro', capa: '/ramos/restaurantes.webp', foco: '50% 40%',
    fotos: ['/ramos/restaurantes-1.webp', '/ramos/restaurantes-2.webp', '/ramos/restaurantes.webp'],
    cor: ['#1c0a07', '#fff1e2', '#ff9a3c', '#1c0a07'],
    titulos: ['Os mais pedidos', 'Preços'],
    valores: [['Duplo da casa', 'R$ 39'], ['Massa ao sugo', 'R$ 46'], ['Salada da horta', 'R$ 34']],
    onde: 'Entrega até as 23h', nova: 'Vê o prato, o preço e se entrega no bairro.', cliente: 'Repete o último pedido.',
    volta: ['Duplo da casa e fritas', 'R$ 54', ['Agora', '19h30', '20h30'], 'Pedir de novo', 'Pedido feito para as 19h30.', '/ramos/restaurantes.webp'],
  },
  {
    slug: 'bares', rotulo: 'Bares e eventos', dito: 'bar', nome: 'Bar do Tião',
    frase: 'Sua casa é onde a turma comemora.',
    pergunta: 'Onde vocês comemorariam um aniversário?', tempo: 'Vou lá há 8 anos.', apoio: 'Melhor drink do bairro.',
    cartao: 'Cardápio, programação e reserva de mesa', capa: '/ramos/bares.webp', foco: '50% 45%',
    fotos: ['/ramos/bares-1.webp', '/ramos/bares-2.webp', '/ramos/bares.webp'],
    cor: ['#150619', '#ffe8fa', '#ff7ad1', '#150619'],
    titulos: ['A casa', 'Programação'],
    valores: [['Noite Cítrica', 'sexta, 21h'], ['Samba da casa', 'sábado, 20h'], ['Aniversário', 'lista até 23h']],
    onde: 'Aberto até as 2h', nova: 'Sente o clima, vê a programação e o cardápio.', cliente: 'Pede a mesa ou o aniversário.',
    volta: ['Mesa para 8', 'na varanda', ['Sex, 20h', 'Sex, 21h', 'Sáb, 20h'], 'Pedir a mesa', 'Mesa pedida para sexta, às 21h.'],
  },
  {
    slug: 'lojas', rotulo: 'Lojas', dito: 'loja', nome: 'Ateliê da Bia',
    frase: 'Você escolhe cada peça a dedo.',
    pergunta: 'Alguém indica uma loja boa pra presente?', tempo: 'Compro lá há 8 anos.', apoio: 'Nunca saí de mão vazia.',
    cartao: 'Peças, medidas e valores', capa: '/fotos/costureira.webp', foco: '40% 30%',
    fotos: ['/ramos/lojas.webp', '/ramos/lojas-1.webp', '/ramos/lojas-2.webp'],
    cor: ['#f5ece1', '#2a190f', '#a43f16', '#ffffff'],
    titulos: ['Chegou agora', 'Valores'],
    valores: [['Bolsa Lua', 'R$ 389'], ['Bolsa Sela', 'R$ 329'], ['Porta-cartão', 'R$ 89']],
    onde: 'Envio para todo o Brasil', nova: 'Vê a peça, a medida e o valor.', cliente: 'Vê o que chegou e pede para separar.',
    volta: ['Bolsa Lua', 'R$ 389', ['Café', 'Preto', 'Caramelo'], 'Separar para mim', 'Separada na cor preta.'],
  },
  {
    slug: 'beleza', rotulo: 'Beleza e estética', dito: 'salão', nome: 'Neide Cabelos',
    frase: 'Sua cliente não larga o espelho.',
    pergunta: 'Alguém conhece uma cabeleireira boa?', perguntaAberta: 'Alguém indica um salão bom?', tempo: 'Vou lá há 8 anos.', apoio: 'Também vou. Ninguém acerta o corte igual.',
    cartao: 'Trabalhos, valores e horários livres', capa: '/fotos/cabeleireira.webp', foco: '50% 22%',
    fotos: ['/ramos/beleza-1.webp', '/ramos/beleza-2.webp', '/ramos/beleza.webp'],
    cor: ['#ffe7e4', '#2c1430', '#c81857', '#ffffff'],
    titulos: ['Trabalhos', 'Valores'],
    valores: [['Corte', 'R$ 90'], ['Escova', 'R$ 70'], ['Cor', 'a partir de R$ 180']],
    onde: 'Aberto até as 19h', nova: 'Vê os trabalhos, os valores e onde fica.', cliente: 'Marca de novo com quem já atende.',
    volta: ['Corte e escova', 'R$ 160', ['Qui, 14h', 'Qui, 16h', 'Sex, 10h'], 'Marcar de novo', 'Marcado para quinta, às 16h.'],
  },
  {
    slug: 'clinicas', rotulo: 'Clínicas', dito: 'clínica', nome: 'Clínica Vida Boa',
    frase: 'Seu paciente traz a família.',
    pergunta: 'Alguém indica uma clínica boa?', tempo: 'Minha família toda vai lá.', apoio: 'Atendem muito bem.',
    cartao: 'Equipe, convênios e horários', capa: '/ramos/clinicas.webp', foco: '50% 30%',
    fotos: ['/ramos/clinicas-1.webp', '/ramos/clinicas-2.webp', '/ramos/clinicas.webp'],
    cor: ['#eaf5fa', '#0d2a39', '#0d6a8f', '#ffffff'],
    titulos: ['Quem atende', 'Consultas'],
    valores: [['Primeira consulta', 'R$ 220'], ['Retorno', 'incluso'], ['Convênios', 'ver a lista']],
    onde: 'Entrada sem degrau', nova: 'Vê a equipe, os convênios e como chegar.', cliente: 'Remarca ou pede o retorno.',
    volta: ['Retorno com a Dra. Helena', 'incluso', ['Ter, 9h', 'Qua, 15h', 'Qui, 11h'], 'Marcar o retorno', 'Retorno marcado para quarta, às 15h.'],
  },
  {
    slug: 'academias', rotulo: 'Academias', dito: 'academia', nome: 'Estúdio Fôlego',
    frase: 'Você sabe o nome de cada aluno.',
    pergunta: 'Tem academia boa aqui perto?', tempo: 'Treino lá há 3 anos.', apoio: 'O professor sabe o nome de todo mundo.',
    cartao: 'Turmas, valores e aula experimental', capa: '/ramos/academias.webp', foco: '55% 25%',
    fotos: ['/ramos/academias-1.webp', '/ramos/academias-2.webp', '/ramos/academias.webp'],
    cor: ['#0d100b', '#f1ffe4', '#b8f53d', '#0d100b'],
    titulos: ['O espaço', 'Planos'],
    valores: [['Mensal', 'R$ 129'], ['Trimestral', 'R$ 109 por mês'], ['Aula experimental', 'R$ 0']],
    onde: 'Das 6h às 22h', nova: 'Vê as turmas, os valores e pede uma aula experimental.', cliente: 'Confere o horário do dia.',
    volta: ['Treino de hoje', 'com a Jô', ['7h', '18h30', '20h'], 'Confirmar presença', 'Presença confirmada às 18h30.'],
  },
  {
    slug: 'escolas', rotulo: 'Escolas e cursos', dito: 'escola', nome: 'Escola Boa Prosa',
    frase: 'Seu aluno chama os amigos.',
    pergunta: 'Alguém indica um curso bom?', tempo: 'Estudo lá há 2 anos.', apoio: 'Meu filho também faz e ama.',
    cartao: 'Turmas, horários e primeira aula', capa: '/ramos/escolas.webp', foco: '50% 30%',
    fotos: ['/ramos/escolas-1.webp', '/ramos/escolas-2.webp', '/ramos/escolas.webp'],
    cor: ['#fff3cf', '#1b2750', '#2146c4', '#ffffff'],
    titulos: ['As aulas', 'Turmas'],
    valores: [['Inglês iniciante', 'seg e qua'], ['Conversação', 'ter e qui'], ['Infantil', 'sábado']],
    onde: 'A 5 minutos do metrô', nova: 'Conhece a aula e encontra a turma.', cliente: 'Acha calendário, avisos e reposições.',
    volta: ['Conversação', 'com a Marina', ['Ter, 19h', 'Qui, 19h', 'Sáb, 10h'], 'Confirmar a aula', 'Aula confirmada para quinta, às 19h.'],
  },
  {
    slug: 'pet-shops', rotulo: 'Pet shops', dito: 'pet shop', nome: 'Patas do Zeca',
    frase: 'O cachorro entra abanando o rabo.',
    pergunta: 'Alguém indica um pet shop de confiança?', tempo: 'O Thor entra abanando o rabo.', apoio: 'O meu também adora.',
    cartao: 'Banho, hotel e preço por porte', capa: '/ramos/pet-shops.webp', foco: '50% 25%',
    fotos: ['/ramos/pet-shops-1.webp', '/ramos/pet-shops-2.webp', '/ramos/pet-shops.webp'],
    cor: ['#ffefd0', '#3a2106', '#b04f06', '#ffffff'],
    titulos: ['O dia por aqui', 'Por porte'],
    valores: [['Banho pequeno', 'R$ 60'], ['Banho grande', 'R$ 95'], ['Diária no hotel', 'R$ 85']],
    onde: 'Leva e traz no bairro', nova: 'Vê o espaço e o preço por porte.', cliente: 'Repete o banho do mês.',
    volta: ['Banho do Thor', 'R$ 95', ['Sex, 9h', 'Sex, 14h', 'Sáb, 10h'], 'Repetir o banho', 'Banho marcado para sexta, às 14h.'],
  },
  {
    slug: 'imobiliarias', rotulo: 'Imobiliárias', dito: 'imobiliária', nome: 'Casa e Chave',
    frase: 'Você conhece cada rua do bairro.',
    pergunta: 'Alguém conhece um corretor bom no bairro?', tempo: 'Achei meu apê com eles.', apoio: 'Conhecem cada rua daqui.',
    cartao: 'Imóveis por dentro e visita marcada', capa: '/ramos/imobiliarias.webp', foco: '50% 55%',
    fotos: ['/ramos/imobiliarias-1.webp', '/ramos/imobiliarias-2.webp', '/ramos/imobiliarias.webp'],
    cor: ['#eeece4', '#1b2822', '#2a6048', '#ffffff'],
    titulos: ['Por dentro', 'Disponíveis'],
    valores: [['Casa no jardim', 'R$ 790 mil'], ['Apê de 2 quartos', 'R$ 420 mil'], ['Estúdio', 'R$ 1.900 por mês']],
    onde: 'Visita com hora marcada', nova: 'Vê o imóvel por dentro e o bairro.', cliente: 'Recebe o que combina com a procura.',
    volta: ['3 casas novas para você', 'no bairro', ['Sáb, 10h', 'Sáb, 14h', 'Dom, 11h'], 'Marcar visita', 'Visita marcada para sábado, às 14h.'],
  },
  {
    slug: 'servicos', rotulo: 'Serviços', dito: 'prestação de serviços', nome: 'Oficina do Tonho',
    frase: 'Quem contrata você não troca mais.',
    pergunta: 'Alguém conhece um mecânico de confiança?', perguntaAberta: 'Preciso de alguém bom e de confiança. Quem indica?', tempo: 'Chamo há 8 anos.', apoio: 'Nunca me deixou na mão.',
    cartao: 'Serviços, faixa de preço e agenda', capa: '/fotos/mecanico.webp', foco: '45% 25%',
    fotos: ['/ramos/servicos.webp', '/ramos/servicos-1.webp', '/ramos/servicos-2.webp'],
    cor: ['#0a1620', '#eaf6ff', '#4db5ec', '#0a1620'],
    titulos: ['Quem indica', 'Faixa de preço'],
    valores: [['Revisão completa', 'R$ 320'], ['Troca de óleo', 'R$ 180'], ['Freio', 'a partir de R$ 240']],
    onde: 'Atende com hora marcada', nova: 'Vê quem indica e a faixa de preço.', cliente: 'Pede de novo contando o que mudou.',
    volta: ['Revisão de sempre', 'R$ 320', ['Seg, 8h', 'Ter, 8h', 'Qua, 13h'], 'Marcar de novo', 'Revisão marcada para terça, às 8h.', '/fotos/mecanico-p.webp'],
  },
]

// As fotos de pessoas têm duas medidas. O navegador escolhe a que basta para a tela.
export const medidas = (foto) => (foto.startsWith('/fotos/') ? `${foto.replace('.webp', '-p.webp')} 640w, ${foto} 900w` : '')
export const larguraNoO = '(min-width: 900px) 26vw, 50vw'

export const porSlug = (slug) => ramos.find((r) => r.slug === slug)

// Dentro de um ramo cabem negócios bem diferentes. Quando o nome diz qual é, a história muda junto.
const doces = {
  tempo: 'Compro lá há 8 anos.', apoio: 'O bolo de lá é imperdível.', cartao: 'O que tem hoje, preços e encomendas',
  capa: '/fotos/confeiteira.webp', foco: '60% 20%', fotos: ['/ramos/doces-1.webp', '/ramos/doces-2.webp', '/fotos/confeiteira-p.webp'],
  cor: ['#fff0ea', '#3a1712', '#b8371f', '#ffffff'], titulos: ['Saindo agora', 'Preços'],
  valores: [['Bolo do dia', 'R$ 64'], ['Caixa de doces', 'R$ 48'], ['Bolo de festa', 'a partir de R$ 140']],
  onde: 'Encomendas até as 18h', nova: 'Vê o que tem, o preço e como encomendar.', cliente: 'Repete a última encomenda.',
  volta: ['Bolo de festa', 'R$ 140', ['Sex, 10h', 'Sex, 16h', 'Sáb, 9h'], 'Pedir de novo', 'Bolo pedido para sexta, às 16h.'],
}
const oficiosPorNome = {
  beleza: [
    [/barbear|barber|\bbarba/, {
      dito: 'barbearia', quem: 'Léo', perguntaAberta: 'Alguém indica uma barbearia boa?', tempo: 'Corto lá há 8 anos.', apoio: 'Também corto lá. Nunca errou.', cartao: 'Cortes, valores e horários livres',
      capa: '/fotos/barbeiro.webp', foco: '50% 14%', fotos: ['/ramos/barbearia-1.webp', '/ramos/barbearia-2.webp', '/fotos/barbeiro-p.webp'],
      cor: ['#15110d', '#fff3e4', '#e9a24b', '#15110d'], valores: [['Corte', 'R$ 50'], ['Barba', 'R$ 40'], ['Corte e barba', 'R$ 80']],
      nova: 'Vê os cortes, os valores e onde fica.', cliente: 'Marca de novo com o mesmo barbeiro.',
      volta: ['Corte e barba', 'R$ 80', ['Qui, 18h', 'Qui, 19h', 'Sáb, 10h'], 'Marcar de novo', 'Marcado para quinta, às 19h.'],
    }],
  ],
  restaurantes: [
    [/padar|panif/, { ...doces, dito: 'padaria', perguntaAberta: 'Alguém indica uma padaria boa?' }],
    [/confeit|doce|\bbolo|brigad|\btorta|patiss|cake/, { ...doces, dito: 'confeitaria', perguntaAberta: 'Alguém indica quem faz bolo bom?' }],
    [/\bcafe|cafeteria|coffee/, { ...doces, dito: 'cafeteria', perguntaAberta: 'Alguém indica um café gostoso?', tempo: 'Vou lá há 8 anos.' }],
    [/pizz/, { dito: 'pizzaria', perguntaAberta: 'Alguém indica uma pizza boa?' }],
    [/hamb|burg/, { dito: 'hamburgueria', perguntaAberta: 'Alguém indica um hambúrguer bom?' }],
    [/lanch/, { dito: 'lanchonete' }],
  ],
  lojas: [
    [/\bflor|floricult|orquid/, {
      dito: 'floricultura', perguntaAberta: 'Alguém indica uma floricultura boa?', apoio: 'Chega sempre na hora.', cartao: 'Buquês, valores e entrega no dia',
      capa: '/fotos/florista.webp', foco: '45% 26%', fotos: ['/ramos/flores-1.webp', '/ramos/flores-2.webp', '/fotos/florista-p.webp'],
      cor: ['#eff4ea', '#1d2b1c', '#b02f59', '#ffffff'], titulos: ['Chegou hoje', 'Valores'],
      valores: [['Buquê do dia', 'R$ 89'], ['Arranjo de mesa', 'R$ 120'], ['Orquídea', 'R$ 95']],
      onde: 'Entrega no mesmo dia', nova: 'Vê o buquê, o valor e quando chega.', cliente: 'Repete o buquê da última data.',
      volta: ['Buquê do dia', 'R$ 89', ['Hoje, 17h', 'Sex, 10h', 'Sáb, 9h'], 'Pedir de novo', 'Buquê pedido para sexta, às 10h.'],
    }],
  ],
  bares: [[/buffet|\bfest|evento/, { dito: 'buffet', perguntaAberta: 'Alguém indica um lugar bom pra festa?', tempo: 'Fiz a minha festa lá.' }]],
  servicos: [
    [/oficin|mecan|auto|funilar/, { dito: 'oficina', perguntaAberta: 'Alguém conhece um mecânico de confiança?', tempo: 'Levo o carro lá há 8 anos.' }],
  ],
}
export function doOficio(r, nome) {
  const t = String(nome || '').normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase()
  const achado = r && (oficiosPorNome[r.slug] || []).find(([re]) => re.test(t))
  return achado ? { ...r, ...achado[1] } : r
}

// Quem aparece dentro do O na abertura. Cada foto puxa o nome que está sendo escrito no campo.
export const oficios = [
  { foto: '/fotos/cabeleireira.webp', foco: '50% 12%', nome: 'Neide Cabelos', ramo: 'beleza', alt: 'Cabeleireira arrumando o cabelo de um cliente' },
  { foto: '/fotos/mecanico.webp', foco: '40% 20%', nome: 'Oficina do Tonho', ramo: 'servicos', alt: 'Mecânico concentrado em uma peça' },
  { foto: '/fotos/costureira.webp', foco: '45% 20%', nome: 'Ateliê da Bia', ramo: 'lojas', alt: 'Costureira na máquina, com um tecido laranja' },
  { foto: '/fotos/confeiteira.webp', foco: '60% 15%', nome: 'Doces da Lu', ramo: 'restaurantes', alt: 'Confeiteira cobrindo um bolo' },
  { foto: '/fotos/barbeiro.webp', foco: '50% 10%', nome: 'Barbearia do Jota', ramo: 'beleza', alt: 'Barbeiro fazendo uma barba' },
  { foto: '/fotos/florista.webp', foco: '45% 15%', nome: 'Flores da Rose', ramo: 'lojas', alt: 'Florista atendendo na loja' },
]

const pistas = [
  ['beleza', /barbear|barber|cabel|sal[aã]o|beleza|est[eé]tic|esmalt|unha|nail|sobrancelh|c[ií]lio|lash|\bspa\b|maqui|make|hair|depil|coiff|manicure/],
  ['pet-shops', /\bpets?\b|\bpet|vet|c[aã]es|cachorr|\bdog|gato|\bcat\b|banho e tosa|bicho|patas|pata\b/],
  ['clinicas', /cl[ií]nic|\bdra?\.?\b|odont|dent|fisio|psic|nutri|m[eé]dic|sa[uú]de|terap|consult[oó]rio|derma|pediat|ortop|laborat/],
  ['academias', /academ|\bgym|\bfit|cross|personal|treino|pilates|yoga|muay|jiu|\bluta|funcional|\bbox\b|corrida/],
  ['escolas', /escol|col[eé]gio|curso|\baula|idioma|ingl[eê]s|nata[cç][aã]o|m[uú]sica|dan[cç]a|creche|ber[cç]|ballet|bal[eé]\b|professor/],
  ['imobiliarias', /imob|im[oó]ve|corret|aluguel|casa e chave|condom[ií]n|empreend/],
  ['restaurantes', /restaur|pizz|hamb|burg|lanch|padar|panif|confeit|doce|\bbolo|caf[eé]|sushi|temak|marmit|churras|a[cç]a[ií]|sorvet|cantina|bistr|food|pastel|espet|brasa|cozinha|gourmet|assad|salgad|brigad/],
  ['bares', /\bbar\b|\bpub\b|botec|chop|adega|cervej|balada|buffet|evento|rooftop|\bfest|drink/],
  ['lojas', /loja|moda|roupa|boutiq|bolsa|cal[cç]ad|sapat|j[oó]ia|ateli|\bflor|presente|papelar|[oó]tica|m[oó]ve(l|is)|decor|perfum|brech|store|shop|variedad|\bkids|celular|vinho/],
  ['servicos', /oficin|mec[aâ]n|el[eé]tr|encan|hidr[aá]u|pint(or|ura)|reforma|marcen|serralh|foto|v[ií]deo|advog|advoc|contab|arquit|engen|design|limpez|frete|mudan|tattoo|tatua|chaveir|climat|ar condic|inform[aá]t|segur|despach|previd|auto|lava|jardin|vidra|gesso|obra/],
]
export function adivinhar(nome) {
  const t = String(nome || '').toLowerCase()
  const achado = pistas.find(([, re]) => re.test(t))
  return achado && achado[0]
}

export function endereco(nome) {
  const limpo = String(nome || '')
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .replace(/&/g, 'e')
    .replace(/[^a-z0-9]/g, '')
    .slice(0, 26)
  return limpo
}
