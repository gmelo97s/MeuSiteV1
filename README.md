# CODEM

Site do estúdio independente de Guilherme Melo, com portfólio interativo, showreel e pedido de prévia pelo WhatsApp.

## Desenvolvimento

Use Node.js 24. Na raiz do projeto, execute:

```sh
npm ci --cache /tmp/codem-npm-cache
npm run dev -- --host 0.0.0.0 --port 3000 --strictPort
```

Gere a versão estática com `npm run build`. Para testar o conteúdo de `dist/`, use `npm run preview`.

## Conteúdo

- Abertura, estúdio, processo e metadados em `index.html`. Direção visual em `src/styles/main.css`.
- Portfólio e alternância entre gravações de desktop e celular em `src/portfolio.js`, com mídia em `public/videos/`.
- Briefing em `src/contact.html` e composição da mensagem em `src/contact.js`. O visitante revisa e envia o pedido pelo WhatsApp.
- Arte do monitor em `public/art/` e imagem para compartilhamento em `public/og.jpg`.

O site dispensa backend e chaves de API.
