# CODEM · Sites sob medida pro seu negócio

Página de vendas da CODEM: um mundo branco infinito no estilo "construto" da Matrix, com texto grande, aparelhos flutuando em camadas e o código verde aparecendo nas costuras. A página conversa com o dono de negócio que acha que não precisa de site, mostra com dados onde está a atenção do cliente dele, prova com cinco sites reais no ar e leva para a prévia grátis pelo WhatsApp. Ele só paga depois de aprovar o site no ar.

## Rodar

```bash
npm install
npm run dev      # desenvolvimento
npm run build    # gera dist/ (é o que a Vercel publica)
```

A Vercel publica a partir da branch `main`.

## A página, cena por cena

1. **Entrada (como no filme):** um quarto escuro com um monitor antigo. A câmera se aproxima devagar e o terminal digita "Acorda...", "Seu cliente está preso no celular..." e "Siga o coelho branco.". Aparece o coelho para clicar (ou tocar); vem o "Toc, toc." com som de batida, a tela vira chuva de código, a câmera entra no monitor, um círculo branco se abre e o logo se desenha e sobe para o topo. Sem clique, a entrada continua sozinha em 9 segundos. Na segunda visita da mesma sessão ela é curta, e dá para pular com o botão, Esc ou Enter. Quem pede menos movimento no sistema não vê a entrada.
2. **Abertura:** "Você acha que não precisa de um site..." e a frase da dor num terminal preto: "seu cliente te procurou hoje. e achou o seu concorrente". O celular espia por baixo.
3. **VSL** (presa na tela enquanto rola): o celular cresce até o centro, com ícones flutuando em volta em profundidade, e roda o vídeo da jornada de pessoas comuns em São Paulo procurando um negócio e achando o concorrente.
4. **A nota fiscal:** aluguel, fachada, estoque, funcionários, panfleto... e "onde o seu cliente passa 5 horas por dia ✕". Depois a pergunta: "Por que você investe em tudo, menos onde estão a atenção e o dinheiro de verdade?".
5. **O celular, o amigo comum** (presa na tela): "Seja sincero: quantas vezes você pegou o celular hoje?" e um dado por vez, do mais leve ao mais decisivo, cada um com sua animação e fonte.
6. **Objeções em loop:** um terminal digita a objeção, risca e decodifica a resposta sozinho, uma atrás da outra. Parar o mouse em cima pausa; os traços embaixo levam a qualquer objeção.
7. **Recursos com demonstração de verdade** (rolagem lateral): busca por voz, realidade aumentada (pizza 3D em tamanho real, com "Ver na minha mesa" no celular), combinações inteligentes, logo animada em 2D e 3D, sem comissão de plataforma, visual de streaming, fotos e vídeos tratados (antes e depois), SEO explicado, rastreamento de anúncios e texto que vende. Os botões de cima levam a cada recurso.
8. **O que custa ficar de fora:** dois números com fonte e a fala do Sebrae.
9. **Bem-vindo ao mundo real** (rolagem lateral): um cliente por tela, nesta ordem: Bolsa & Verso, Mitte (cardápio), Mitte (reservas), Zoobotica Pet Shop e Acqua Fisio Fortunata. Cada um com o que foi feito (linha do tempo), o que mudou, o site no notebook e no celular girando em 3D e pontos "+" para ver o detalhe. No celular, as etapas passam uma por vez e cada case para inteiro na tela.
10. **Como funciona:** três passos e a conversa no WhatsApp do jeito que o cliente vai ver.
11. **A escolha:** a cena das pílulas montada a partir do storyboard, em primeira pessoa. A pessoa toca numa pílula (na imagem ou nos botões): a azul termina em "Amanhã, tudo igual."; a vermelha em "Veja como ficaria o seu site." com o botão da prévia. Os planos com pessoas aparecem "vistos em código" (chuva verde desenhando a cena), para ninguém ficar identificável.
12. **Dúvidas** e **rodapé** preto com a chuva de código: "fim da simulação. O resto é com você."

**Pop-up de saída:** uma vez por visita, quando a pessoa tenta sair (mouse indo para fora da janela no computador; subida rápida de volta ao topo no celular), depois de 15 segundos e de ter rolado pelo menos uma tela e pouco: "Vai voltar pra Matrix?".

**Formulário (a sala do Arquiteto):** os botões "Quero ver meu site" abrem uma sala branca com uma parede curva de monitores. Três perguntas, uma por tela; a cada resposta a sala chega mais perto e mais telas acendem com o nome do negócio. No fim, a mensagem pronta vai pelo WhatsApp.

## Onde mexer

| Quero mudar… | Onde |
|---|---|
| Textos de todas as cenas | `index.html` |
| Número do WhatsApp | `PHONE` em `src/util.js` e os links `wa.me/5511937654207` no `index.html` |
| Frases e tempos da entrada | linha do tempo em `boot()` em `src/boot.js` |
| Qual VSL aparece | `pick` em `src/hero.js` (padrão `vsl-a`; `?vsl=b` no endereço mostra a `vsl-b`) |
| Dados do "amigo comum" | `#atencao` no `index.html`; animação em `attention()` em `src/sections.js` |
| Objeções e respostas | lista `#obj-list` no `index.html`; tempos em `objections()` em `src/sections.js` |
| Recursos e demonstrações | `#recursos` no `index.html` e `src/features.js` |
| Clientes do portfólio (ordem, cores, linha do tempo, resultado, vídeos, pontos "+") | `CASES` em `src/work.js` |
| Conversa do "Como funciona" | `MSG` em `how()` em `src/sections.js` |
| Cena das pílulas (planos e tempos) | `SHOT` e as funções `opening`, `blue` e `red` em `src/pills.js` |
| Pop-up de saída | `#exit` no `index.html` e regras em `src/exit.js` |
| Formulário | `#qf` no `index.html` e `src/form.js` |
| Cores, tamanhos de letra e espaçamentos | variáveis no topo de `src/style.css` |
| Vídeos e capas dos sites | `public/media/` (`-m` é o celular, `-d` o computador e `-s` a versão leve) |
| Pizza 3D da realidade aumentada | `public/media/pizza.glb`, gerada por `tools/gen-pizza.html` (abrir com `npm run dev`) |
| Imagem que aparece ao compartilhar o link | `public/og.jpg` (1200 × 630) |

## Fontes dos dados

- Mais de 5 horas por dia no celular: Statista, 2025.
- 3h49 por dia nas redes sociais: We Are Social e Meltwater, Digital 2025 Brazil.
- 139 milhões compraram pela internet e 73% pelo WhatsApp: SPC Brasil e Offerwise, divulgado pela Agência Sebrae.
- 96% leem avaliações e 9 em 10 descartam nota abaixo de 4: Reclame Aqui e Harmo, Decisão Local 2025.
- 47% desistem da compra sem informações da empresa: State of Search Brasil 5, Hedgehog Digital, 2024.
- Mais de 40% do faturamento dos pequenos negócios já vem das vendas digitais: Sebrae, 2023.

Valores das demonstrações (comissão, funil de anúncios) são exemplos e estão marcados como tal na página.

## Identidade

- Branco infinito com letras de código flutuando em camadas e um chão em perspectiva; preto só na entrada, na escolha das pílulas e no rodapé.
- Geist nos textos e Geist Mono nos momentos de "sistema" (terminal, objeções, etiquetas).
- Verde da Matrix só onde o código aparece. Vermelho da pílula nos botões de ação.
- Nenhum texto pequeno: o menor tamanho é 14 a 16 px, e os títulos vão até 132 px.

## Bibliotecas

GSAP com ScrollTrigger (cenas presas na tela, rolagem lateral e animações), Lenis (rolagem macia no computador; no celular a rolagem é a nativa, com encaixe nas faixas laterais) e model-viewer (realidade aumentada, carregado só quando o cartão aparece). O iPhone e o notebook são feitos em CSS; as chuvas de código e a "visão em código" das pílulas são canvas. O CSS sai sem minificação de propósito, para o site publicado ficar idêntico ao que foi testado. Com "reduzir movimento" ligado no sistema, nada fica preso na tela e tudo aparece em fluxo normal.
