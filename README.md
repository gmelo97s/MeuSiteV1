# Codem · Você acha que não precisa de um site...

Site comercial em português do Brasil. O Vite gera 11 entradas HTML estáticas com títulos, descrições, capas e links próprios. Todas compartilham o portfólio, o processo comercial e o pedido de prévia pelo WhatsApp.

## Rodar localmente

Use Node.js 22.12 ou mais recente e npm.

```bash
npm ci
npm run dev
```

- `npm test` compila o site e verifica páginas, arquivos de mídia, links internos, campanhas, contatos e busca.
- `npm run build` gera a pasta `dist/`.
- `npm run preview` serve a última compilação.

## Páginas para os anúncios

| Endereço | Público | O visitante experimenta |
| --- | --- | --- |
| `/` | Página principal | Ver quem aparece na busca, comparar conversas, simular pedidos dos dez ramos e riscar as próprias objeções |
| `/restaurantes/` | Restaurantes | Pedir por voz ou texto, combinar pratos e ver uma pizza em 3D |
| `/bares/` | Bares e eventos | Escolher a programação e pedir uma mesa |
| `/lojas/` | Lojas | Abrir a bolsa e conferir os detalhes antes de escolher a cor |
| `/beleza/` | Beleza e estética | Comparar os horários de saída antes da festa |
| `/clinicas/` | Clínicas | Conhecer equipe, planos e acessibilidade e pedir uma consulta |
| `/academias/` | Academias | Comparar turmas e pedir uma aula experimental |
| `/escolas/` | Escolas e cursos | Testar uma pergunta em inglês e encontrar uma turma |
| `/pet-shops/` | Pet shops | Conhecer os cuidados do dia e solicitar banho por porte |
| `/imobiliarias/` | Imobiliárias | Ver a casa por ambiente e marcar uma visita |
| `/servicos/` | Profissionais e prestadores de serviços | Comparar os valores de uma sessão individual e de equipe |

As marcas, preços e mensagens dos exemplos são ilustrativos. As demonstrações locais simulam o que o negócio receberia. O portfólio exibe gravações dos projetos da Codem.

Para usar uma rota em campanha, acrescente os parâmetros de mídia depois da barra final, por exemplo `/clinicas/?utm_source=instagram&utm_campaign=consultas`. Não há coleta de métricas ou pixels de anúncios neste projeto.

## Experiência no celular

Até 740 px, a barra inferior abre as abas Início, Projetos e Seu ramo. Os projetos também aparecem no meio da página inicial, com um botão de nome para cada um. Seu ramo oferece busca e uma grade de segmentos. Os três passos ficam um embaixo do outro. Em telas curtas, como um iPhone com a barra do navegador aberta, a promessa da abertura sai porque o botão fixo já diz o mesmo. Cada campanha tem chamada curta e demonstração por toque. O pedido de prévia abre em um painel que pode ser fechado pela alça. A indicação de movimento reduzido do sistema desativa as animações e a reprodução automática.

## Oferta da Codem

Os valores ficam em `src/prices.js` e os testes impedem que um preço seja escrito em outro arquivo.

A prévia é gratuita em até 24 horas nos dois formatos. Em `#planos`, a compra do site completo começa em R$ 800 e o cliente se torna proprietário. Na assinatura de R$ 89 por mês, o site fica disponível enquanto a assinatura estiver ativa, sem taxa de criação. Cada opção leva ao pedido de prévia com o formato escolhido. A ação geral de prévia funciona sem compromisso com um formato.

O link Seja parceiro, no rodapé, abre um painel próprio. A área de atuação é opcional. A mensagem de parceria segue para o WhatsApp pelo mesmo número comercial e não inclui os dados da prévia. Não há cobrança, envio de mensagens ou cadastro automático de parceiros.

## Roteiro de revisão

- Abra `/` em uma sessão nova. A animação do coelho dura 4,34 segundos. Use Escape, role ou toque em Pular abertura para ir diretamente ao site. O botão Rever abertura no rodapé repete a cena. Links com fragmento e páginas de anúncio pulam a abertura.
- No topo, o cartão ao lado do astronauta troca de busca sozinho e mostra quem apareceu.
- Em `/#objecoes`, a linha laranja risca cada objeção enquanto a resposta aparece. Toque em qualquer uma para ir direto a ela, ou pause no botão.
- Em `/#a-noite`, leia as duas mensagens. Em `/#vitrine`, mude a cor da bolsa e toque em Ver mensagem. Em `/#pedido`, troque o segmento e confira a mensagem de exemplo. A simulação não abre o WhatsApp.
- Nas nove campanhas com álbum, abra `#por-dentro`. Use as opções, arraste a imagem ou avance com as setas. O botão de prévia abre o contato comercial da Codem.
- Em `/restaurantes/#cardapio`, digite ou diga “quero algo leve”. Escolha acompanhamentos e confira o total em Ver pedido. A busca por texto funciona sem microfone.
- Em `/restaurantes/?demo=pizza`, gire e amplie o modelo. No computador, o QR Code aponta para essa mesma rota na origem atual. O modelo e o visualizador só são baixados ao abrir a experiência. Há uma foto alternativa em navegadores sem WebGL 2.

### Voz, recomendações e realidade aumentada

O assistente Brasa usa um classificador local de vizinhos mais próximos (k-NN) com frases em português, vetores TF-IDF de palavras e trigramas. As opções e justificativas vêm do catálogo. Não há API de IA generativa. Alergias e restrições incertas exigem confirmação com a equipe. O assistente é uma demonstração comercial.

O navegador pede permissão para usar o microfone somente quando a pessoa aciona a busca por voz. O reconhecimento de fala depende do navegador, que pode enviar o áudio ao seu provedor de transcrição. O site da Codem não armazena a gravação.

A projeção da pizza de 30 cm depende de HTTPS, câmera e suporte a WebXR, Scene Viewer ou Quick Look. Para testar em outro dispositivo, a página e o GLB devem estar acessíveis nele. O Scene Viewer pode não conseguir carregar o arquivo em uma prévia protegida por login. Confira a escala em uma superfície bem iluminada com um aparelho compatível antes de veicular a campanha.

## Publicação

Publique o conteúdo de `dist/` na raiz do domínio, com suporte a `index.html` por diretório. A configuração para a Vercel está em `vercel.json`. Use uma prévia de implantação para revisar antes de atualizar a versão de produção.

Para gerar um sitemap e endereços absolutos de compartilhamento, informe a origem pública em `SITE_URL` no ambiente de compilação. A Vercel fornece o endereço do projeto automaticamente quando as variáveis de sistema estão habilitadas. Sem uma origem, a compilação local mantém os caminhos relativos à raiz.

## Manutenção

| Mudança | Arquivo |
| --- | --- |
| Telefone do WhatsApp, logotipo e ícones | `src/brand.js` |
| Preços | `src/prices.js` |
| Planos e parcerias | `src/offers.js`, `src/offers-ui.js` e `src/offers.css` |
| Buscas do cartão da abertura | `src/rival.js` e `src/rival-ui.js` |
| Objeções e respostas | `src/doubts.js`, `src/doubts-ui.js` e `src/doubts.css` |
| Mensagem e etapas da prévia | `src/brief.js` e `src/brief.css` |
| Texto, cor, simulação e FAQ de cada segmento | `src/campaigns.js` |
| Estrutura das campanhas e do celular interativo | `src/landing.js` e `src/landing.css` |
| Termos e sinônimos da busca | `src/search.js` |
| Navegação, abertura, rodapé e metadados | `src/render.js` |
| Projetos, filme, como funciona e dúvidas | `src/sections.js` e `src/sections.css` |
| Abertura, coelho e montagem da marca | `src/prelude.js`, `src/prelude.css` e `src/rabbit.js` |
| Estrelas, órbita e parallax | `src/space.js`, `src/orbit.js`, `src/depth.js` e `src/launch-motion.js` |
| História, loja e simulação na página principal | `src/journey.js`, `src/journey-ui.js` e `src/journey.css` |
| Álbum de cada segmento | `src/showcase.js`, `src/showcase-ui.js` e `src/showcase.css` |
| Cardápio e assistente | `src/menu.js`, `src/menu-ui.js`, `src/menu.css`, `src/dishes.js` e `src/recommend.js` |
| Visualização 3D | `src/pizza.js`, `src/pizza.css` e `public/models/margherita.glb` |
| Abas, gestos e layout por dispositivo | `src/mobile.js`, `src/mobile.css` e `src/main.js` |
| Tipografia e estilos gerais | `src/style.css` |
| Artes, capas, gravações e áudio | `public/art/` e `public/media/` |

As fontes Geist e Geist Mono são servidas pelo próprio site. A trilha ambiente `orbita.m4a` só toca quando o visitante liga o som. Durante a exibição de `codem-reel.mp4`, a trilha ambiente pausa.

O pedido de prévia monta a mensagem localmente e oferece um link `wa.me` para o visitante conferir e enviar no WhatsApp. O formulário não grava os dados em um servidor.

As 11 capas de compartilhamento estão em `public/art/social/`. Para atualizá-las, com Playwright e o Chromium disponíveis, rode `node tools/covers.cjs` enquanto o servidor de desenvolvimento estiver ativo. O comando também aceita a URL de uma prévia local. Compile novamente para incluir as capas atualizadas.
