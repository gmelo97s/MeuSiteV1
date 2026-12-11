// Cada anúncio continua na sua página. As marcas e as ofertas do celular são exemplos.
export const campaigns = [
  {
    slug: 'restaurantes',
    label: 'Restaurantes',
    color: '#ff7042',
    mobile: {
      title: 'Do cardápio ao pedido.',
      action: 'Testar o pedido',
      chapters: ['Conhecer o prato', 'Montar o combo', 'Pedir no WhatsApp'],
    },
    headline: 'Quem tem fome não espera resposta.',
    lead: 'No site do seu restaurante, o cliente escolhe o prato, monta o combo e manda o pedido completo pelo WhatsApp.',
    cta: 'Quero a prévia grátis',
    brand: 'Brasa',
    product: 'Duplo da casa',
    caption: 'Smash duplo + acompanhamento · R$ 39',
    action: 'Montar meu combo',
    question: 'O que vai acompanhar?',
    options: ['Fritas', 'Anéis de cebola', 'Batatas rústicas'],
    result: 'Oi! Quero um Duplo da casa. {opcao} pra acompanhar, por favor. Em quanto tempo posso retirar?',
    story: 'O lanche apareceu no feed. O preço ficou no direct.',
    argument:
      'Enquanto a chapa está cheia, alguém quer saber se o combo vem com batata. Um toque na foto pode dar a resposta e ainda oferecer a sobremesa.',
    steps: [
      [
        'Abrir o apetite',
        'A foto do prato vem com ingredientes, preço e tamanho da porção. Dá pra escolher sem ampliar um PDF.',
      ],
      [
        'Completar o pedido',
        'Na hora de montar o combo, o cliente escolhe os extras e vê o total mudar a cada toque.',
      ],
      [
        'Chegar à cozinha',
        'Itens, quantidades e observações chegam juntos ao WhatsApp, prontos para a equipe conferir.',
      ],
    ],
    faq: [
      'Posso manter os apps de delivery?',
      'Sim. Você pode receber pedidos diretos pelo site e continuar nos aplicativos. A Codem não cobra comissão sobre o pedido que chega pelo seu WhatsApp.',
    ],
    project: 'drinks',
  },
  {
    slug: 'bares',
    label: 'Bares e eventos',
    color: '#ff79cd',
    mobile: {
      title: 'O brinde começa na reserva.',
      action: 'Testar a reserva',
      chapters: ['Ver o ambiente', 'Escolher a noite', 'Pedir uma mesa'],
    },
    headline: 'Seu bar passou no teste do grupo?',
    lead: 'Com um link pro site do bar, a turma conhece a casa, confere a programação e pede uma mesa pelo WhatsApp.',
    cta: 'Ver prévia do meu bar',
    brand: 'Lume',
    product: 'Noite Cítrica',
    caption: 'Sexta · DJ a partir das 21h · Pinheiros',
    action: 'Quero uma mesa',
    question: 'Qual é o tamanho da turma?',
    options: ['Mesa pra 2', 'Mesa pra 4', 'Mesa pra 8'],
    result: 'Oi! Quero reservar pra Noite Cítrica de sexta. {opcao}. Tem lugar às 21h?',
    story: 'Doze amigos, quatro sugestões e um aniversário pra marcar.',
    argument:
      'Um quer saber se tem música. Outra quer ver os preços. Quem faz aniversário só quer juntar todo mundo. Dê ao grupo um link que resolva as três coisas.',
    steps: [
      [
        'Sentir o clima',
        'Um vídeo curto mostra a luz, a pista e as mesas do jeito que a turma vai encontrar na sexta.',
      ],
      [
        'Combinar a noite',
        'Quem abre o link já vê o cardápio, a agenda de shows e as condições para aniversariantes.',
      ],
      [
        'Pedir a reserva',
        'A pessoa informa data e tamanho do grupo. A equipe recebe os detalhes e confirma se tem lugar.',
      ],
    ],
    faq: [
      'Dá pra ter regras diferentes para aniversários?',
      'Sim. A página pode explicar a lista de convidados, o horário limite e os benefícios de cada noite antes do pedido de reserva.',
    ],
    project: 'reservas',
  },
  {
    slug: 'lojas',
    label: 'Lojas',
    color: '#f6bf84',
    mobile: {
      title: 'Da vitrine pra sacola.',
      action: 'Testar a sacola',
      chapters: ['Ver os detalhes', 'Filtrar as peças', 'Fechar a sacola'],
    },
    headline: 'Preço só no direct custa caro.',
    lead: 'Na vitrine do seu site, a cliente compara modelos, confere as medidas e manda a sacola direto pro seu WhatsApp.',
    cta: 'Ver prévia da vitrine',
    brand: 'Alva',
    product: 'Bolsa Lua',
    caption: 'Couro natural · 26 × 18 cm · R$ 389',
    action: 'Escolher a cor',
    question: 'Qual cor vai na sacola?',
    options: ['Café', 'Preto', 'Caramelo'],
    result: 'Oi! Quero a Bolsa Lua na cor {opcao}. Pode calcular o frete pro meu CEP?',
    story: 'São 23h47. A loja fechou. Ela ainda está escolhendo.',
    argument:
      'A dúvida que separa a foto do pedido é pequena. Cabe um livro nessa bolsa? Uma imagem por dentro e as medidas certas podem resolver a compra hoje à noite.',
    steps: [
      [
        'Ver de perto',
        'Fotos em detalhe mostram textura e acabamento. Uma foto em uso ajuda a entender o tamanho real.',
      ],
      [
        'Encontrar a peça',
        'A busca e os filtros levam a cliente até o modelo, a cor e o tamanho que ela tem em mente.',
      ],
      [
        'Levar a sacola',
        'O site monta uma mensagem com as peças, as variações e o total. Sua loja combina a entrega.',
      ],
    ],
    faq: [
      'Preciso de uma loja com pagamento online?',
      'Não. A cliente pode montar a sacola no site e fechar pelo WhatsApp. Você confere a disponibilidade e combina pagamento e envio como já faz hoje.',
    ],
    project: 'bolsa',
  },
  {
    slug: 'beleza',
    label: 'Beleza e estética',
    color: '#ffa7b0',
    mobile: {
      title: 'Do look salvo à hora marcada.',
      action: 'Testar agendamento',
      chapters: ['Escolher o visual', 'Ver tempo e preço', 'Pedir um horário'],
    },
    headline: 'Ela salvou a foto. E o seu salão?',
    lead: 'No seu site, cada foto leva ao serviço certo, com preço inicial, duração e um jeito fácil de pedir horário com quem fez.',
    cta: 'Ver prévia do meu salão',
    brand: 'Musa',
    product: 'Escova com ondas',
    caption: 'Cerca de 50 min · A partir de R$ 90',
    action: 'Pedir um horário',
    question: 'Quando fica melhor pra você?',
    options: ['Sexta de manhã', 'Sexta à tarde', 'Sábado de manhã'],
    result: 'Oi! Vi a escova com ondas no site e queria marcar. {opcao} seria ótimo. Tem horário?',
    story: 'Ela tem uma festa às 19h. Dá tempo de fazer esse cabelo?',
    argument:
      'A foto fez a cliente se imaginar pronta. Agora ela precisa encaixar a escova entre o trabalho e a festa. Mostre o tempo de cadeira ali mesmo, ao lado do resultado.',
    steps: [
      [
        'Escolher o visual',
        'A galeria separa cortes, cores e finalizações. Cada foto identifica a pessoa que fez o trabalho.',
      ],
      [
        'Planejar a visita',
        'O serviço mostra duração, faixa de preço e o que pode mudar depois da avaliação profissional.',
      ],
      [
        'Conversar com o salão',
        'O pedido já indica o serviço, o profissional e o período de preferência para a recepção conferir.',
      ],
    ],
    faq: [
      'E quando o preço depende do cabelo?',
      'Você pode mostrar um valor inicial, explicar o que interfere no preço e oferecer uma avaliação antes de marcar o serviço.',
    ],
    project: 'bolsa',
  },
  {
    slug: 'clinicas',
    label: 'Clínicas',
    color: '#75e2e7',
    mobile: {
      title: 'A um toque da recepção.',
      action: 'Testar agendamento',
      chapters: ['Conhecer a equipe', 'Planejar a ida', 'Solicitar consulta'],
    },
    headline: 'A consulta começa na busca.',
    lead: 'O site da sua clínica apresenta a equipe, explica as formas de atendimento e aproxima o paciente da recepção.',
    cta: 'Ver prévia da clínica',
    brand: 'Aura',
    product: 'Clínica geral',
    caption: 'Consultas presenciais · Vila Mariana',
    action: 'Solicitar consulta',
    question: 'Qual período você prefere?',
    options: ['Pela manhã', 'À tarde', 'No fim do dia'],
    result:
      'Olá! Gostaria de agendar uma consulta de clínica geral. {opcao} seria melhor pra mim. Quais horários estão livres?',
    story: '“Aceita meu convênio? Tem elevador? Como chego aí?”',
    argument:
      'Quem procura atendimento já tem o suficiente com que se preocupar. Deixe as informações práticas à vista para a conversa com a recepção começar pelo horário.',
    steps: [
      [
        'Conhecer a equipe',
        'Cada profissional tem espaço para apresentar sua formação, registro e área de atuação.',
      ],
      [
        'Organizar a ida',
        'Endereço, mapa, acessibilidade, convênios e formas de pagamento ficam juntos na página da unidade.',
      ],
      [
        'Pedir uma consulta',
        'O paciente escolhe a especialidade e o período. A recepção confirma o horário pelo canal da clínica.',
      ],
    ],
    faq: [
      'Podemos usar o sistema de agendamento da clínica?',
      'Se o sistema já oferece um link público de agendamento, o botão pode levar até ele. Também dá para encaminhar o paciente à recepção pelo WhatsApp.',
    ],
    project: 'escola',
  },
  {
    slug: 'academias',
    label: 'Academias',
    color: '#c4fa58',
    mobile: {
      title: 'De “eu vou” a “já marquei”.',
      action: 'Simular inscrição',
      chapters: ['Assistir ao treino', 'Escolher a turma', 'Experimentar a aula'],
    },
    headline: '“Segunda eu começo.” Às que horas?',
    lead: 'Mostre treinos, planos e horários no site da academia. Quem encontrar uma turma pode pedir a primeira aula ali mesmo.',
    cta: 'Ver prévia da academia',
    brand: 'Pulso',
    product: 'Treino funcional',
    caption: 'Aula experimental · 45 min · Segunda',
    action: 'Quero experimentar',
    question: 'Que hora cabe na sua segunda?',
    options: ['Às 7h', 'Às 12h', 'Às 19h'],
    result: 'Oi! Quero experimentar o funcional na segunda. {opcao} funciona pra mim. Ainda tem vaga?',
    story: 'Ele sai às 18h. Se a turma for às 19h, dá pra ir.',
    argument:
      'Um vídeo do treino dá vontade de começar. Uma grade de horários que dá pra ler no celular ajuda a pessoa a colocar o treino na agenda.',
    steps: [
      [
        'Ver o treino',
        'Vídeos curtos apresentam as modalidades, os professores e o ritmo de uma aula para iniciantes.',
      ],
      [
        'Encaixar na rotina',
        'A grade por dia e horário mostra a duração da aula e quais planos dão acesso àquela turma.',
      ],
      [
        'Testar uma aula',
        'A modalidade e o horário escolhido seguem no pedido de aula experimental para a equipe confirmar.',
      ],
    ],
    faq: [
      'Consigo divulgar uma aula experimental por modalidade?',
      'Sim. Cada modalidade pode ter uma página ou seção própria, com horários e um botão que já identifica o treino escolhido na mensagem.',
    ],
    project: 'escola',
  },
  {
    slug: 'escolas',
    label: 'Escolas',
    color: '#7cbcff',
    mobile: {
      title: 'A aula antes da matrícula.',
      action: 'Simular inscrição',
      chapters: ['Assistir a uma aula', 'Encontrar o nível', 'Pedir uma indicação'],
    },
    headline: 'Mostre a aula antes da matrícula.',
    lead: 'No site da escola, o futuro aluno conhece o professor, encontra a turma do nível dele e pede uma aula experimental.',
    cta: 'Ver prévia da escola',
    brand: 'Papo',
    product: 'Inglês na prática',
    caption: 'Conversação · Até 6 adultos por turma',
    action: 'Conhecer uma turma',
    question: 'Como está seu inglês hoje?',
    options: ['Estou começando', 'Entendo e falo pouco', 'Já converso bem'],
    result: 'Oi! Queria experimentar uma aula de inglês. {opcao}. Qual turma vocês recomendam?',
    story: 'Ele quer aprender inglês. Só tem medo de travar na aula.',
    argument:
      'Imagine se ele pudesse assistir a um pedacinho da primeira aula antes de entrar na sala. Ver o professor acolher uma dúvida pode dizer mais que uma página sobre o método.',
    steps: [
      [
        'Entrar na sala',
        'Um trecho de aula revela como o professor explica, propõe uma atividade e conversa com a turma.',
      ],
      [
        'Descobrir o nível',
        'Exemplos do que o aluno já consegue fazer ajudam a distinguir os níveis sem decifrar siglas.',
      ],
      [
        'Dar o primeiro passo',
        'A escola recebe o curso de interesse e o nível indicado pelo aluno para sugerir a primeira aula.',
      ],
    ],
    faq: [
      'A escola tem cursos para crianças e adultos. Dá pra separar?',
      'Sim. Quem entra escolhe a faixa etária e vê os cursos, as turmas e as orientações de matrícula para aquele público.',
    ],
    project: 'escola',
  },
  {
    slug: 'pet-shops',
    label: 'Pet shops',
    color: '#ffce43',
    mobile: {
      title: 'A confiança vem antes do banho.',
      action: 'Testar agendamento',
      chapters: ['Explorar o espaço', 'Ver preços por porte', 'Marcar um banho'],
    },
    headline: 'A primeira visita é sem o cachorro.',
    lead: 'No site do pet shop, o tutor conhece o espaço, vê o preço por porte e pede um horário de banho pelo WhatsApp.',
    cta: 'Ver prévia do pet shop',
    brand: 'Dengo',
    product: 'Dia de banho',
    caption: 'Banho, secagem e unhas · A partir de R$ 65',
    action: 'Escolher o porte',
    question: 'Quanto pesa seu cachorro?',
    options: ['menos de 10 kg', 'de 10 a 25 kg', 'mais de 25 kg'],
    result:
      'Oi! Quero marcar o banho do meu cachorro. Ele pesa {opcao}. Qual o valor e o próximo horário livre?',
    story: 'Antes de entregar a guia, ela quer ver quem vai receber.',
    argument:
      'Levar o cachorro a um lugar novo exige confiança. Uma visita em vídeo mostra onde ele espera, quem dá o banho e como funciona a hora de buscar.',
    steps: [
      [
        'Abrir as portas',
        'Um passeio pelo espaço apresenta a equipe e mostra como os animais ficam durante cada serviço.',
      ],
      [
        'Entender o valor',
        'O tutor escolhe o porte, confere o que está incluso e vê o preço dos cuidados extras antes de pedir.',
      ],
      [
        'Preparar a chegada',
        'A equipe recebe porte e serviço na mensagem e pode combinar o horário e orientar sobre a visita.',
      ],
    ],
    faq: [
      'Também ofereço creche e hotel. Cabe tudo no site?',
      'Sim. Banho, creche e hospedagem podem ter seções separadas, cada uma com fotos, valores, requisitos de vacinação e pedidos de horário ou diária.',
    ],
    project: 'pet',
  },
  {
    slug: 'imobiliarias',
    label: 'Imobiliárias',
    color: '#71edbe',
    mobile: {
      title: 'O tour começa no celular.',
      action: 'Simular agendamento',
      chapters: ['Percorrer o imóvel', 'Conferir os custos', 'Combinar a visita'],
    },
    headline: 'A visita começa antes da chave.',
    lead: 'No site da imobiliária, o cliente percorre a casa, confere os custos e pede uma visita com o imóvel certo na mensagem.',
    cta: 'Ver minha prévia grátis',
    brand: 'Vão',
    product: 'Casa Horizonte',
    caption: 'Alto de Pinheiros · 320 m² · 3 suítes',
    action: 'Quero visitar',
    question: 'Quando você quer ver a casa?',
    options: ['Quinta à tarde', 'Sexta de manhã', 'Sábado de manhã'],
    result:
      'Olá! Gostaria de visitar a Casa Horizonte, no Alto de Pinheiros. {opcao} seria ideal. Podemos combinar?',
    story: 'Ela amou a cozinha. Ele quer saber se cabem dois carros.',
    argument:
      'Os dois receberam o mesmo anúncio e têm perguntas diferentes. Uma página com planta, vídeo e ficha completa ajuda o casal a decidir se vale sair de casa no sábado.',
    steps: [
      [
        'Percorrer a casa',
        'A galeria segue a ordem de uma visita, da entrada à varanda, com a planta por perto para se localizar.',
      ],
      [
        'Fazer as contas',
        'Preço, IPTU e condomínio aparecem junto da metragem, do número de vagas e dos detalhes do bairro.',
      ],
      [
        'Agendar a visita',
        'A referência do imóvel e o período de preferência chegam ao corretor junto com o pedido de visita.',
      ],
    ],
    faq: [
      'Posso anunciar um único imóvel nas redes sociais?',
      'Sim. Cada imóvel pode ter um link próprio para o anúncio. Quem clica chega direto à página da casa ou do apartamento que viu.',
    ],
    project: 'reservas',
  },
  {
    slug: 'servicos',
    label: 'Serviços',
    color: '#ff945d',
    mobile: {
      title: 'Do portfólio ao orçamento.',
      action: 'Simular orçamento',
      chapters: ['Ver referências', 'Comparar serviços', 'Pedir uma proposta'],
    },
    headline: 'Do “quanto custa?” ao “quero esse”.',
    lead: 'Seu site mostra trabalhos parecidos com o que o cliente procura e ajuda a transformar uma pergunta solta em orçamento.',
    cta: 'Ver minha prévia grátis',
    brand: 'Foco',
    product: 'Retrato profissional',
    caption: 'Estúdio ou externa · São Paulo e região',
    action: 'Pedir orçamento',
    question: 'Onde vamos fotografar?',
    options: ['No estúdio', 'Na minha empresa', 'Ao ar livre'],
    result:
      'Oi! Queria um orçamento para um retrato profissional. {opcao}, de preferência. Quais pacotes você oferece?',
    story: 'O cliente pediu seu preço. Faltou dizer pra qual trabalho.',
    argument:
      'Um retrato de perfil e uma sessão para a equipe inteira pedem orçamentos diferentes. Seu portfólio pode ajudar o cliente a explicar o que quer antes da primeira mensagem.',
    steps: [
      [
        'Mostrar o trabalho',
        'Projetos separados por serviço ajudam o cliente a encontrar referências parecidas com a ideia dele.',
      ],
      [
        'Explicar a entrega',
        'Cada serviço detalha o que está incluso, as etapas e as escolhas que fazem o valor variar.',
      ],
      [
        'Receber o pedido',
        'Perguntas curtas sobre data, local e tamanho do projeto dão a você uma base para montar a proposta.',
      ],
    ],
    faq: [
      'Preciso publicar meus preços?',
      'Não. Se o valor muda a cada trabalho, o site mostra as opções e reúne os detalhes que você precisa para preparar um orçamento sob medida.',
    ],
    project: 'bolsa',
  },
]
