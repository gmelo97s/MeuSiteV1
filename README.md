# CODEM · Sites sob medida pro seu negócio

Página de vendas da CODEM, no estilo "construto": fundo branco infinito, texto grande, aparelhos flutuando e a Matrix aparecendo nas costuras. A página conversa direto com o dono de negócio que acha que não precisa de site, mostra o que ele não vê, prova com cinco sites reais no ar e leva para a prévia grátis pelo WhatsApp. Ele só paga depois de aprovar o site no ar.

## Rodar

```bash
npm install
npm run dev      # desenvolvimento
npm run build    # gera dist/ (é o que a Vercel publica)
```

A Vercel publica a partir da branch `main`.

## A página, cena por cena

1. **Entrada:** tela preta e um terminal verde que digita "Acorda.", "Tem gente procurando o que você vende. Agora." e "E não está te achando.". A chuva de código toma a tela, um círculo branco se abre (o construto), o logo da CODEM se desenha e sobe para o topo. Na segunda visita da mesma sessão a entrada é curta, e dá para pular com o botão, um toque, Enter ou a roda do mouse. Quem pede menos movimento no sistema não vê a entrada.
2. **Abertura:** "Você acha que não precisa de um site." A pessoa escolhe o que vende (comida, beleza, saúde, loja, pet, academia ou serviços) e o celular espia por baixo, com a hora de verdade na tela de bloqueio e notificações de uma busca.
3. **A busca que ele não vê** (presa na tela enquanto rola): o celular sobe e vira o palco. Alguém digita "[ramo] perto de mim", aparecem três concorrentes, o "Seu negócio" não aparece e falha, o cliente fecha com o primeiro e a tela vira chuva de código. A busca muda conforme o ramo escolhido na abertura. É uma simulação com nomes fictícios, e a página diz isso.
4. **O cliente que você perde:** as palavras acendem do cinza ao preto conforme a rolagem e fecham em "Essa é a Matrix.".
5. **Números:** quatro cartões que nascem juntos no centro e se dividem como células, com pesquisas reais (PwC, Sebrae, Locaweb e EBANX).
6. **Objeções:** "Eu sei o que você está pensando." Cada objeção é digitada, riscada e decodificada letra por letra na resposta.
7. **Bem-vindo ao mundo real:** o portfólio com só estes cinco sites, nesta ordem: Acqua Fisio Fortunata, Zoobotica Pet Shop, Mitte (cardápio), Mitte (reservas de aniversário) e Bolsa & Verso. Uma palavra cromada gigante fica atrás do notebook e do celular; a cada site o celular dá uma volta inteira e a tela troca, a palavra se decodifica na próxima e três cartões orbitam o celular.
8. **Como funciona:** três passos e a conversa no WhatsApp do jeito que o cliente vai ver.
9. **A escolha:** "Agora você sabe. Não dá pra desver." R$ 0 para ver, 24 horas para a prévia, só paga depois de aprovar. Pílula azul (fecha a aba, e a página responde) ou pílula vermelha (abre o formulário).
10. **Dúvidas** e **rodapé** preto com a chuva de código: "fim da simulação. O resto é com você."

Os botões "Quero ver meu site" abrem um formulário de três perguntas, uma por tela, que monta a mensagem e envia pelo WhatsApp.

## Onde mexer

| Quero mudar… | Onde |
|---|---|
| Textos de todas as cenas | `index.html` |
| Número do WhatsApp | `PHONE` em `src/util.js` e os links `wa.me/5511937654207` no `index.html` |
| Frases do terminal da entrada | `LINES` em `src/boot.js` |
| Ramos da busca simulada, concorrentes fictícios e confirmação | `RAMOS` em `src/stage.js` |
| Tempo de cada passo da busca | linha do tempo em `src/stage.js` (vai de 0 a 10 ao longo da rolagem) |
| Objeções e respostas | lista `#obj-list` no `index.html` |
| Sites do portfólio (palavra, nome, frase, cartões e vídeos) | `WORK` em `src/scenes.js` |
| Conversa do "Como funciona" | `MSG` em `src/scenes.js` |
| Respostas da pílula azul | `LINES` dentro de `pick()` em `src/scenes.js` |
| Cores, tamanhos de letra e espaçamentos | variáveis no topo de `src/style.css` |
| Vídeos e capas dos sites | `public/media/` (`-m` é o celular, `-d` o computador e `-s` a versão leve para internet lenta) |
| Imagem que aparece ao compartilhar o link | `public/og.jpg` (1200 × 630) |

## Identidade

- Branco infinito em quase tudo; preto só na entrada, no último número e no rodapé.
- Geist nos textos e Geist Mono nos momentos de "sistema" (terminal, objeções, etiquetas).
- Verde da Matrix só onde o código aparece. Vermelho da pílula nos botões de ação; azul só na pílula azul.
- Nenhum texto pequeno: o menor tamanho da página é 16 px, e os títulos vão até 132 px.

## Bibliotecas

GSAP com ScrollTrigger (cenas presas na tela e animações) e Lenis (rolagem macia no computador; no celular a rolagem é a nativa). O iPhone e o notebook são feitos em CSS; a chuva de código é um canvas. O CSS sai sem minificação de propósito, para o site publicado ficar idêntico ao que foi testado.
