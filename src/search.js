const terms = {
  restaurantes:
    'restaurante pizzaria pizza lanche lanchonete hamburguer hamburgueria sushi cafe cafeteria padaria confeitaria doceria acai marmita pastelaria comida delivery cozinha sorveteria bistro temakeria churrascaria',
  bares:
    'bar bares boteco pub drink balada choperia cervejaria casa de shows festa evento buffet espaco de festas',
  lojas:
    'loja moda roupa calcados sapato acessorios bolsas semijoias joias boutique ecommerce e commerce floricultura farmacia varejo moveis otica brecho',
  beleza:
    'beleza estetica salao barbearia barbeiro cabelo cabeleireira manicure unhas maquiagem sobrancelhas lash spa depilacao esmalteria nail designer',
  clinicas:
    'clinica saude dentista odonto odontologia consultorio medico medicina psicologia psicologo fisioterapia nutricionista terapeuta hospital ortodontia',
  academias:
    'academia personal fitness treino musculacao yoga pilates crossfit box studio funcional luta jiu-jitsu',
  escolas:
    'escola creche berçario educacao curso professor idiomas ingles natacao danca musica colegio reforco ensino aulas',
  'pet-shops':
    'pet shop petshop banho tosa veterinaria veterinario vet creche canina cachorro hotel canino racao adestrador',
  imobiliarias: 'imobiliaria imoveis imovel corretor aluguel apartamento locacao empreendimento',
  servicos:
    'servico advogado advocacia escritorio engenharia arquiteto arquitetura consultor consultoria contabil contabilidade contador agencia fotografia fotografo obra pintura pintor limpeza instalacao eletricista mecanica oficina reforma marceneiro encanador audiovisual produtor construtora',
}

function normalize(value) {
  return value
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/[^a-z0-9]+/g, ' ')
    .trim()
}

const index = Object.entries(terms).map(([slug, aliases]) => [slug, normalize(aliases).split(' ')])

// Longer whole words take precedence over short prefixes, e.g. "barbearia" vs "bar".
export function findSegment(value) {
  const words = normalize(value)
    .split(' ')
    .filter((word) => word.length >= 3 && !['uma', 'para', 'com', 'meu', 'minha', 'tenho'].includes(word))
  let best = 0,
    match = null
  for (const [slug, aliases] of index) {
    for (const word of words) {
      for (const alias of aliases) {
        const score =
          alias === word || alias + 's' === word
            ? 100 + word.length
            : alias.startsWith(word)
              ? word.length
              : 0
        if (score > best) {
          best = score
          match = slug
        }
      }
    }
  }
  return match
}
