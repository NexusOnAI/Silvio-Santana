# Landing Page — Aposentadoria PcD · Silvio Santana

Site do **Silvio Santana, Advogado Previdenciário (OAB/SP 493.305)**, focado em **aposentadoria da pessoa com deficiência** (Lei Complementar 142/2013). O objetivo é levar o visitante a conversar com a equipe pelo **WhatsApp (11) 92722-2548**.

- **Stack:** HTML + [Vite 8](https://vite.dev) + [Tailwind CSS 4](https://tailwindcss.com) + JavaScript puro (sem framework).
- **Guia do código** (o que cada arquivo faz e como fazer as tarefas comuns): [docs/guia-do-codigo.md](docs/guia-do-codigo.md)
- **Copy de referência** e diferenças em relação ao site: [docs/copy.md](docs/copy.md)

## Como rodar

Requisitos: **Node.js 20.19 ou superior** (testado no Node 24).

```bash
npm install          # instala as dependências (uma vez)
npm run dev          # servidor local em http://localhost:5173 (atualiza ao salvar)
npm run build        # gera a versão final em dist/ (também gera artigos, feedbacks, sitemap e robots)
npm run preview      # abre a versão final localmente
npm run imagens      # regenera as imagens otimizadas a partir de fotos-originais/
npm run artigos      # regenera as páginas de artigo a partir de scripts/artigos-conteudo.mjs
npm run feedbacks    # regenera feedbacks.html a partir de scripts/feedbacks-conteudo.mjs
```

## Páginas

| Página | Arquivo | Conteúdo |
|---|---|---|
| Início | `index.html` | Landing page completa (10 seções) |
| Artigos | `artigos.html` | Lista de artigos do Silvio |
| Cada artigo | `artigos/*.html` | Gerado automaticamente — não editar à mão |
| Feedbacks | `feedbacks.html` | Gerado automaticamente — não editar à mão |

Os links para **Artigos** e **Feedbacks** ficam no rodapé da página inicial.

## Seções da página inicial

1. **Topo** — selo "Aposentadoria da Pessoa com Deficiência", título, texto, credenciais (OAB, 6 anos, online, São Paulo/SP) e foto.
2. **Situações** — carrossel com parallax de 6 condições; ao clicar, abre um painel de detalhes com botão de WhatsApp.
3. **Um ponto importante** — texto sobre vídeo de fundo.
4. **As regras** — fluxo animado com os dois caminhos (tempo de contribuição e idade).
5. **Vídeo** — vídeo do Silvio dentro de um mockup de iPhone, com seta animada.
6. **Fale com a gente** — botão principal de WhatsApp.
7. **Quem vai analisar** — apresentação e formação do Silvio.
8. **Passo a passo** — linha do tempo animada do atendimento.
9. **Perguntas frequentes** — acordeão em duas colunas.
10. **Sua história importa** — chamada final com foto.

Além disso: cabeçalho que vira cápsula ao rolar (com anel de progresso), menu do celular em círculo, widget de WhatsApp com "digitando…" que abre ao carregar a página, e rodapé em colunas.

## Configuração

| O quê | Onde |
|---|---|
| Número do WhatsApp de todos os botões | `src/config.js` → `WHATSAPP_NUMBER` |
| Google Analytics 4 | `src/config.js` → `GA_MEASUREMENT_ID` (vazio = desligado) |
| Domínio do site (sitemap, robots, URLs canônicas) | `.env` → `VITE_SITE_URL` (hoje provisório: `seudominio.com.br`) |
| Mensagens prontas do WhatsApp | `src/main.js` (página inicial) e `src/artigos.js` (demais páginas) |

O `.env` vai para o GitHub porque só contém o domínio. **Não coloque senhas nele** (use `.env.local`, ignorado pelo Git).

## Regras de conteúdo

- O cliente aparece como **"Silvio Santana"**, com o título **"Advogado Previdenciário"**. O "Dr." é usado só no título da seção de vídeo e na saudação do WhatsApp ("Olá, Dr. Silvio!").
- Publicidade na advocacia segue o **Código de Ética da OAB e o Provimento 205/2021**: sem promessa de resultado, sem valores e sem urgência artificial.
- **Feedbacks de clientes:** só com autorização por escrito, identificando a pessoa pelo primeiro nome + inicial e cidade. A página `feedbacks.html` está com `noindex` (fora do Google) até a aprovação do Silvio.

## Pendências antes de publicar

- [ ] Trocar o domínio no `.env`.
- [ ] Revisão do Silvio: números das regras, FAQ, textos dos painéis de situações, textos dos artigos e frases criadas no design (selos das seções, mensagens do widget).
- [ ] Confirmar a autorização dos clientes dos feedbacks e liberar a indexação da página.
- [ ] Preencher o ID do Google Analytics, se for usar.
- [ ] Testar em celular real (iPhone e Android).

## Publicação

O site é estático: publique a pasta `dist/` gerada por `npm run build` em qualquer hospedagem (Vercel, Netlify, Cloudflare Pages, Hostinger etc.). Em plataformas que fazem o build sozinhas, use o comando `npm run build` e a pasta de saída `dist`.

Depois de publicar:

1. Cadastrar o site no **Google Search Console** e enviar `https://SEU-DOMINIO/sitemap.xml`.
2. Criar o **Perfil de Empresa no Google**, que é o que mais pesa em buscas como "advogado previdenciário São Paulo".
3. Testar o compartilhamento do link no WhatsApp (deve aparecer a imagem `og-image.jpg`).

## Créditos das imagens e vídeos

- Fotos, logo e vídeo do Silvio Santana: uso exclusivo do cliente.
- Fotos dos cards de situações: [Unsplash](https://unsplash.com/license), licença gratuita — [coluna](https://unsplash.com/photos/bNdiJ1FEbV4), [visão](https://unsplash.com/photos/aVvZJC0ynBQ), [audição](https://unsplash.com/photos/TBUWFIbiUvc), [mobilidade](https://unsplash.com/photos/75xbITy2szk), [acidente](https://unsplash.com/photos/lw39yeycynE), [mental](https://unsplash.com/photos/tw-mAZXr6H4).
- Vídeo de fundo da seção "Um ponto importante": [Pexels](https://www.pexels.com/license/), vídeo 6101151, licença gratuita.

## Direitos

Projeto privado, desenvolvido para Silvio Santana. Fotos, logotipo, vídeo e textos são de uso exclusivo do cliente. Todos os direitos reservados.
