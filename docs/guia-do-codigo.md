# Guia do código

Explica como o projeto está organizado, o que cada arquivo faz e como realizar as tarefas mais comuns. Para rodar o projeto, veja o [README](../README.md).

## Estrutura de pastas

```
├── index.html                 Página inicial (todas as seções)
├── artigos.html               Lista de artigos
├── artigos/*.html             Páginas de cada artigo — GERADAS, não editar
├── feedbacks.html             Página de feedbacks — GERADA, não editar
├── src/
│   ├── config.js              Número do WhatsApp e ID do Google Analytics
│   ├── main.js                Comportamento da página inicial
│   ├── artigos.js             Comportamento das páginas secundárias (artigos e feedbacks)
│   ├── style.css              Estilos (paleta, componentes, seções, animações)
│   └── header.css             Estilos do cabeçalho e do menu do celular
├── scripts/
│   ├── artigos-conteudo.mjs   Texto dos artigos (edite aqui)
│   ├── gerar-artigos.mjs      Gera artigos/*.html a partir do conteúdo
│   ├── feedbacks-conteudo.mjs Feedbacks dos clientes (edite aqui)
│   ├── gerar-feedbacks.mjs    Gera feedbacks.html a partir do conteúdo
│   └── imagens.mjs            Otimiza as fotos (fotos-originais/ → public/images/)
├── public/                    Arquivos publicados como estão
│   ├── images/                Fotos otimizadas, logo, mockup do iPhone, og-image
│   └── videos/                Vídeo do Silvio e vídeo de fundo, com capas
├── fotos-originais/           Originais em alta resolução (não vão para o site)
├── docs/                      Documentação
├── vite.config.js             Build: páginas, Tailwind, sitemap.xml e robots.txt
└── .env                       Domínio do site (VITE_SITE_URL)
```

## Como as peças se conectam

- **HTML** usa classes do **Tailwind** para layout e espaçamento, e classes próprias (ex.: `.btn-cta`, `.carrossel`, `.fluxo`) para os componentes, definidas em `style.css`.
- A paleta fica em `style.css`, no bloco `@theme`: `ink`, `graphite`, `ivory`, `sand`, `bronze`, `bronze-light`, `bronze-dark`, `stone`. Cada cor vira classe do Tailwind (ex.: `bg-graphite`, `text-bronze-light`). Fontes: **Playfair Display** (títulos, `font-serif`) e **Inter** (texto).
- **JavaScript** só adiciona comportamento: ele liga e desliga classes, e o CSS faz as animações. Exemplos: `.is-visible` (revelar ao rolar), `.is-scrolled` (cabeçalho), `.fluxo-ativo` (regras), `.passos-ativo` (passo a passo), `.is-open` (painel, menu, chat).
- **Acessibilidade:** todas as animações respeitam o "reduzir movimento" do sistema (`prefers-reduced-motion`). Sem JavaScript, o conteúdo aparece normalmente, porque as animações dependem da classe `.js` no `<html>`.

## `src/main.js` — página inicial, bloco a bloco

| Bloco | O que faz |
|---|---|
| Google Analytics | Carrega o GA4 só se `GA_MEASUREMENT_ID` estiver preenchido. `track()` envia eventos. |
| WhatsApp | Monta os links `wa.me` de todos os elementos `[data-whatsapp]` com a mensagem padrão; cada clique registra `generate_lead` no Analytics. |
| Revelação ao rolar | Marca títulos, cards, fotos etc. com `[data-reveal]` e adiciona `.is-visible` quando entram na tela, em cascata. |
| Fotos dos cards no toque | No celular (sem hover), a foto do card aparece quando ele passa pelo centro da tela. |
| Cabeçalho | Vira cápsula ao rolar e atualiza o anel de progresso (`--progress`). |
| Navegação | Descobre a seção atual e move a pílula bronze do menu; seções sem item próprio herdam o mais próximo. |
| Menu do celular | Abre/fecha o menu em círculo; fecha com Esc, clique num link ou ao alargar a tela. |
| Widget de WhatsApp | Ao carregar a página: abre o balão, mostra "digitando…", depois a mensagem e o selo "1". |
| Painel de detalhes | Textos das 6 condições (`DETALHES`) e abertura/troca/fecho do painel abaixo do carrossel. |
| Carrossel | Calcula o parallax (`--px`), controla as setas e o arrastar com o mouse. |
| Vídeo de fundo | Toca só quando está na tela. |
| Regras / Passo a passo / Seta | Disparam as animações uma única vez, quando a seção aparece. |
| Proteção das imagens | Bloqueia o botão direito e o arrastar de imagens. |

## Tarefas comuns

### Trocar o número do WhatsApp
Edite `WHATSAPP_NUMBER` em `src/config.js` (só dígitos, com 55 + DDD). Todos os botões usam esse número.

### Mudar a mensagem pronta do WhatsApp
- Página inicial: `MENSAGEM_PADRAO` (e a mensagem por condição, em `abrirPainel`) em `src/main.js`.
- Artigos e feedbacks: `MENSAGEM` em `src/artigos.js`.

### Incluir ou editar um artigo
1. Em `scripts/artigos-conteudo.mjs`, copie um bloco `{ ... }` e preencha `slug`, `tag`, `data`, `dataTexto`, `titulo`, `resumo` e `corpo` (HTML com `<p>`, `<h2>`, `<ul>`, `<strong>`).
2. Em `artigos.html`, copie um `<article>` da lista e aponte o link para `/artigos/<slug>.html`.
3. Rode `npm run build` (ou `npm run artigos`). A página nova é criada e entra no sitemap com a data informada.

### Incluir um feedback
1. Em `scripts/feedbacks-conteudo.mjs`, copie um bloco e preencha `texto`, `autor` (primeiro nome + inicial), `local` e, se quiser, `tema`.
2. Rode `npm run build` (ou `npm run feedbacks`).
3. Respeite as regras da OAB: autorização por escrito, sem nome completo, sem valores e sem promessa de resultado.

### Liberar a página de feedbacks no Google
Em `scripts/gerar-feedbacks.mjs`, troque `noindex, follow` por `index, follow` e rode o build.

### Trocar uma foto
Substitua o arquivo em `fotos-originais/` mantendo o nome e rode `npm run imagens`. São geradas as versões WebP em `public/images/`, o logo recortado, os ícones e a `og-image.jpg`.

### Trocar o vídeo do Silvio
Coloque o novo arquivo em `public/videos/apresentacao.mp4` (formato vertical) e a capa em `public/videos/apresentacao-capa.jpg`. Se a proporção mudar, ajuste `aspect-ratio` e as medidas de `.video-moldura video` em `style.css`.

### Mudar cores ou fontes
Edite o bloco `@theme` no início de `src/style.css`. As fontes são carregadas do Google Fonts no `<head>` de cada página.

### Alterar o FAQ
Edite as perguntas em `index.html` (seção `#duvidas`) **e** o bloco de dados estruturados (`application/ld+json`) no `<head>`, com o mesmo texto, para o Google exibir corretamente.

### Configurar o domínio
Troque `VITE_SITE_URL` no `.env`. No build, o sitemap, o robots.txt, as URLs canônicas e as imagens de compartilhamento passam a usar o domínio certo.

## Build e SEO

`npm run build` executa, nesta ordem:

1. `gerar-artigos.mjs` → `artigos/*.html`
2. `gerar-feedbacks.mjs` → `feedbacks.html`
3. `vite build` → pasta `dist/`, com CSS e JS otimizados, `sitemap.xml` e `robots.txt`.

O sitemap inclui a página inicial, a página de artigos e cada artigo (com a data de publicação). A página de feedbacks fica de fora enquanto estiver com `noindex`.

## Publicação no servidor

O site é publicado copiando a pasta `dist/` para o servidor Ubuntu. O arquivo `deploy/nginx-site.conf` traz a configuração do Nginx pronta, com o passo a passo nos comentários: HTTPS (certbot), redirecionamentos e cabeçalhos de segurança (CSP, HSTS, proteção contra clickjacking). Também traz o equivalente para Apache.

Ao adicionar um serviço externo (Meta Pixel, vídeo do YouTube, mapa) ou alterar o script inline `classList.add('js')`, atualize a `Content-Security-Policy` desse arquivo. Caso contrário, o navegador bloqueia o recurso.
