# Codem · Seu site em outra órbita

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
| `/` | Página principal | A história da compra depois do expediente, o filme e a busca por ramo |
| `/restaurantes/` | Restaurantes | Montar um combo |
| `/bares/` | Bares e eventos | Reservar uma mesa |
| `/lojas/` | Lojas | Escolher a cor de uma bolsa |
| `/beleza/` | Beleza e estética | Pedir um horário no salão |
| `/clinicas/` | Clínicas | Escolher o período de uma consulta |
| `/academias/` | Academias | Experimentar uma aula de funcional |
| `/escolas/` | Escolas e cursos | Encontrar uma turma de inglês |
| `/pet-shops/` | Pet shops | Solicitar banho por porte |
| `/imobiliarias/` | Imobiliárias | Marcar uma visita |
| `/servicos/` | Profissionais e prestadores de serviços | Pedir um orçamento de fotografia |

As marcas, preços e mensagens dos exemplos são ilustrativos. As demonstrações locais simulam o que o negócio receberia. O portfólio exibe gravações dos projetos da Codem.

Para usar uma rota em campanha, acrescente os parâmetros de mídia depois da barra final, por exemplo `/clinicas/?utm_source=instagram&utm_campaign=consultas`. Não há coleta de métricas ou pixels de anúncios neste projeto.

## Experiência no celular

Até 740 px, a barra inferior abre as abas Início, Projetos e Soluções. Projetos exibe as gravações verticais com navegação por gesto. Soluções oferece busca e uma grade de segmentos. Cada campanha tem chamada curta e demonstração por toque. O pedido de prévia abre em um painel que pode ser fechado pela alça. A indicação de movimento reduzido do sistema desativa as animações e a reprodução automática.

## Publicação

Publique o conteúdo de `dist/` na raiz do domínio, com suporte a `index.html` por diretório. A configuração para a Vercel está em `vercel.json`. Use uma prévia de implantação para revisar antes de atualizar a versão de produção.

Para gerar um sitemap e endereços absolutos de compartilhamento, informe a origem pública em `SITE_URL` no ambiente de compilação. A Vercel fornece o endereço do projeto automaticamente quando as variáveis de sistema estão habilitadas. Sem uma origem, a compilação local mantém os caminhos relativos à raiz.

## Manutenção

| Mudança | Arquivo |
| --- | --- |
| Telefone do WhatsApp, logotipo e ícones | `src/brand.js` |
| Mensagem e etapas da prévia | `src/brief.js` e `src/brief.css` |
| Texto, cor, simulação e FAQ de cada segmento | `src/campaigns.js` |
| Estrutura das campanhas e do celular interativo | `src/landing.js` e `src/landing.css` |
| Termos e sinônimos da busca | `src/search.js` |
| Navegação, abertura, rodapé e metadados | `src/render.js` |
| Projetos, filme, como funciona e dúvidas | `src/sections.js` e `src/sections.css` |
| Movimento, estrelas e modo código | `src/space.js` |
| Abas, gestos e layout por dispositivo | `src/mobile.js`, `src/mobile.css` e `src/main.js` |
| Tipografia e estilos gerais | `src/style.css` |
| Artes, capas, gravações e áudio | `public/art/` e `public/media/` |

As fontes Geist e Geist Mono são servidas pelo próprio site. A trilha ambiente `orbita.m4a` só toca quando o visitante liga o som. Durante a exibição de `codem-reel.mp4`, a trilha ambiente pausa.

O pedido de prévia monta a mensagem localmente e oferece um link `wa.me` para o visitante conferir e enviar no WhatsApp. O formulário não grava os dados em um servidor.

As 11 capas de compartilhamento estão em `public/art/social/`. Para atualizá-las, com Playwright e o Chromium disponíveis, rode `node tools/covers.cjs` enquanto o servidor de desenvolvimento estiver ativo. O comando também aceita a URL de uma prévia local. Compile novamente para incluir as capas atualizadas.
