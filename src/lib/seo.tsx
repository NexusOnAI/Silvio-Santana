// SEO por página: título, descrição, URL canônica, Open Graph e dados estruturados (JSON-LD).
// Cada página chama useSeo({...}). Na pré-renderização (build), os dados vão para o <head> do HTML gerado;
// no navegador, o <head> é atualizado a cada troca de página.

import { createContext, useContext, useEffect } from 'react'
import { SITE_URL, NOME, OAB, EMAIL, INSTAGRAM } from '../config'
import { areas, caminhoArea, GRUPOS } from '../content/areas'

export interface Meta {
  titulo: string
  descricao: string
  caminho: string
  tipo?: 'website' | 'article'
  imagem?: string
  robots?: string
  jsonLd?: object[]
  publicado?: string
  modificado?: string
}

export const ROBOTS_PADRAO = 'index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1'
// Página que ainda não deve aparecer no Google (ex.: sem conteúdo), mas cujos links devem ser seguidos
export const ROBOTS_OCULTO = 'noindex, follow'

// Título da aba e do Google: acrescenta a marca só se couber em 60 caracteres (o Google corta títulos maiores)
const MARCA = ' | Silvio Santana'
export const tituloPagina = (base: string) => (base.length + MARCA.length <= 60 ? base + MARCA : base)

// Coletor usado na pré-renderização
export const SeoContext = createContext<{ meta?: Meta } | null>(null)

export function useSeo(meta: Meta) {
  const coletor = useContext(SeoContext)
  if (coletor) coletor.meta = meta

  useEffect(() => {
    document.title = meta.titulo
    const set = (seletor: string, attr: string, valor: string) => {
      let el = document.head.querySelector<HTMLElement>(seletor)
      if (!el) {
        const [, tag, chave, nome] = seletor.match(/^(\w+)\[(\w+(?::\w+)?)="([^"]+)"\]$/) ?? []
        if (!tag) return
        el = document.createElement(tag)
        el.setAttribute(chave, nome)
        document.head.append(el)
      }
      el.setAttribute(attr, valor)
    }
    const url = SITE_URL + meta.caminho
    set('meta[name="description"]', 'content', meta.descricao)
    set('meta[name="robots"]', 'content', meta.robots ?? ROBOTS_PADRAO)
    set('link[rel="canonical"]', 'href', url)
    set('meta[property="og:title"]', 'content', meta.titulo)
    set('meta[property="og:description"]', 'content', meta.descricao)
    set('meta[property="og:url"]', 'content', url)
    set('meta[property="og:type"]', 'content', meta.tipo ?? 'website')
    document.head.querySelectorAll('script[data-seo]').forEach((s) => s.remove())
    for (const dado of meta.jsonLd ?? []) {
      const s = document.createElement('script')
      s.type = 'application/ld+json'
      s.dataset.seo = ''
      s.textContent = JSON.stringify(dado)
      document.head.append(s)
    }
  }, [meta.caminho]) // eslint-disable-line react-hooks/exhaustive-deps
}

const esc = (t: string) => t.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;')

// <head> completo de uma página, usado pela pré-renderização
export function headHtml(meta: Meta) {
  const url = SITE_URL + meta.caminho
  const imagem = SITE_URL + (meta.imagem ?? '/images/og-image.jpg')
  // Organizado em blocos comentados, para o código-fonte ficar legível (Ctrl+U no navegador)
  const linhas = [
    '',
    '<!-- ============ SEO: título, descrição e endereço oficial da página ============ -->',
    `<title>${esc(meta.titulo)}</title>`,
    `<meta name="description" content="${esc(meta.descricao)}" />`,
    `<meta name="robots" content="${meta.robots ?? ROBOTS_PADRAO}" />`,
    `<link rel="canonical" href="${url}" />`,
    '',
    '<!-- ============ Compartilhamento: WhatsApp, Facebook, LinkedIn e X ============ -->',
    `<meta property="og:type" content="${meta.tipo ?? 'website'}" />`,
    `<meta property="og:locale" content="pt_BR" />`,
    `<meta property="og:site_name" content="Silvio Santana · Advogado" />`,
    `<meta property="og:url" content="${url}" />`,
    `<meta property="og:title" content="${esc(meta.titulo)}" />`,
    `<meta property="og:description" content="${esc(meta.descricao)}" />`,
    `<meta property="og:image" content="${imagem}" />`,
    `<meta property="og:image:width" content="1200" />`,
    `<meta property="og:image:height" content="630" />`,
    `<meta property="og:image:alt" content="Silvio Santana, advogado previdenciário em São Paulo" />`,
    `<meta name="twitter:card" content="summary_large_image" />`,
    `<meta name="twitter:title" content="${esc(meta.titulo)}" />`,
    `<meta name="twitter:description" content="${esc(meta.descricao)}" />`,
    `<meta name="twitter:image" content="${imagem}" />`,
  ]
  if (meta.publicado) linhas.push(`<meta property="article:published_time" content="${meta.publicado}" />`)
  if (meta.modificado) linhas.push(`<meta property="article:modified_time" content="${meta.modificado}" />`)
  if (meta.jsonLd?.length) {
    linhas.push('', '<!-- ============ Dados estruturados para o Google (schema.org) ============ -->')
    for (const dado of meta.jsonLd) {
      // JSON indentado, alinhado com o resto do <head>
      const json = JSON.stringify(dado, null, 2).replace(/</g, '\\u003c').replace(/\n/g, '\n    ')
      linhas.push(`<script type="application/ld+json" data-seo>\n    ${json}\n    </script>`)
    }
  }
  linhas.push('')
  return linhas.join('\n    ')
}

// ---------- Dados estruturados (schema.org) ----------
export const ids = {
  site: `${SITE_URL}/#site`,
  escritorio: `${SITE_URL}/#escritorio`,
  silvio: `${SITE_URL}/#silvio`,
}

export const ldEscritorio = () => ({
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'WebSite',
      '@id': ids.site,
      url: `${SITE_URL}/`,
      name: 'Silvio Santana · Advogado',
      inLanguage: 'pt-BR',
      publisher: { '@id': ids.escritorio },
    },
    {
      '@type': 'LegalService',
      '@id': ids.escritorio,
      name: 'Silvio Santana — Advogado',
      url: `${SITE_URL}/`,
      image: `${SITE_URL}/images/og-image.jpg`,
      logo: `${SITE_URL}/images/logo-completo-escuro.webp`,
      description:
        'Advocacia previdenciária: aposentadorias, aposentadoria da pessoa com deficiência, benefícios por incapacidade, auxílio-acidente, salário-maternidade, BPC/LOAS, revisões e direitos do servidor público (PAD, readaptação e aposentadoria).',
      knowsAbout: [
        'Direito Previdenciário',
        'INSS',
        'Planejamento previdenciário',
        'Aposentadoria da pessoa com deficiência',
        'Benefícios por incapacidade',
        'Auxílio-acidente',
        'Salário-maternidade',
        'BPC/LOAS',
        'Revisão de benefício',
        'Processo administrativo disciplinar',
        'Readaptação de servidor público',
        'Aposentadoria do servidor público',
      ],
      email: EMAIL,
      telephone: '+55-11-92722-2548',
      sameAs: [INSTAGRAM.url],
      availableLanguage: 'pt-BR',
      areaServed: [
        { '@type': 'City', name: 'São Paulo' },
        { '@type': 'State', name: 'São Paulo' },
        { '@type': 'Country', name: 'Brasil' },
      ],
      address: { '@type': 'PostalAddress', addressLocality: 'São Paulo', addressRegion: 'SP', addressCountry: 'BR' },
      employee: { '@id': ids.silvio },
      // Serviços com link para a página de cada área (ajuda o Google a ligar o escritório às buscas por serviço)
      hasOfferCatalog: {
        '@type': 'OfferCatalog',
        name: 'Áreas de atuação',
        itemListElement: areas.map((a) => ({
          '@type': 'Offer',
          itemOffered: { '@type': 'Service', name: a.titulo, url: SITE_URL + caminhoArea(a), category: GRUPOS[a.grupo].titulo },
        })),
      },
    },
    {
      '@type': 'Person',
      '@id': ids.silvio,
      name: NOME,
      jobTitle: 'Advogado',
      identifier: OAB,
      url: `${SITE_URL}/#sobre`,
      description: 'Advogado com atuação em Direito Previdenciário (INSS e regimes próprios) e direitos do servidor público.',
      alumniOf: { '@type': 'CollegeOrUniversity', name: 'Universidade São Judas Tadeu' },
      knowsAbout: ['Direito Previdenciário', 'Aposentadoria da pessoa com deficiência', 'Aposentadoria do servidor público', 'Servidor público'],
      sameAs: [INSTAGRAM.url],
      image: `${SITE_URL}/images/silvio-sobre.webp`,
      worksFor: { '@id': ids.escritorio },
    },
  ],
})

export const ldFaq = (itens: { pergunta: string; resposta: string }[]) => ({
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: itens.map((f) => ({
    '@type': 'Question',
    name: f.pergunta,
    acceptedAnswer: { '@type': 'Answer', text: f.resposta },
  })),
})

export const ldTrilha = (itens: { nome: string; caminho: string }[]) => ({
  '@context': 'https://schema.org',
  '@type': 'BreadcrumbList',
  itemListElement: itens.map((it, i) => ({ '@type': 'ListItem', position: i + 1, name: it.nome, item: SITE_URL + it.caminho })),
})
