# Codem

Site da Codem. Sites para quem é bom no que faz.

A pessoa escreve o nome do negócio e a página conta a história dele: a indicação, a resposta de sempre, o risco laranja, o link que chega e o site aberto no celular.

## Onde mudar

| O quê | Arquivo |
| --- | --- |
| Preços e WhatsApp | `src/dados/precos.js` |
| Textos, fotos e cores de cada ramo | `src/dados/ramos.js` |
| Projetos reais e seus links | `src/dados/projetos.js` |
| Números do infográfico e fontes | `src/dados/fontes.js` |
| Perguntas e respostas | `src/dados/perguntas.js` |
| Textos das telas | `src/pagina/render.js` |

## Páginas

A inicial e uma por ramo, para anúncio e prospecção: `/restaurantes/`, `/bares/`, `/lojas/`, `/beleza/`, `/clinicas/`, `/academias/`, `/escolas/`, `/pet-shops/`, `/imobiliarias/`, `/servicos/`. Cada uma tem a própria imagem de prévia no WhatsApp, em `public/marca/og-*.jpg`.

## Link para prospectar

`/?nome=Barbearia+do+Zé` abre a página já com o nome do cliente na história, no celular e na mensagem do WhatsApp. Quando o nome não diz o ramo, use a página do ramo: `/restaurantes/?nome=Cantinho+da+Vó`.

## Rodar

```
npm install
npm run dev
npm test
```

## Créditos

Fotos das pessoas na abertura: Pexels. Letra: Geist, licença em `public/fontes/LICENCA-Geist.txt`. Animação: GSAP.
