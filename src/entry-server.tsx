// Renderiza uma página no build (pré-renderização): devolve o HTML, o CSS crítico e os dados de SEO.
// Usado por scripts/prerender.mjs. Também exporta a lista de páginas do site.

import { renderToString } from 'react-dom/server'
import { StaticRouter } from 'react-router'
import { CacheProvider } from '@emotion/react'
import createEmotionServer from '@emotion/server/create-instance'
import { App } from './App'
import { criarCacheEmotion } from './emotion'
import { SeoContext, headHtml, type Meta } from './lib/seo'
import { areas, caminhoArea } from './content/areas'
import { artigos } from './content/artigos'
import { galeria, participacoes } from './content/midia'

export function render(url: string) {
  const cache = criarCacheEmotion()
  const { extractCriticalToChunks, constructStyleTagsFromChunks } = createEmotionServer(cache)
  const coletor: { meta?: Meta } = {}

  const html = renderToString(
    <SeoContext.Provider value={coletor}>
      <CacheProvider value={cache}>
        <StaticRouter location={url}>
          <App />
        </StaticRouter>
      </CacheProvider>
    </SeoContext.Provider>
  )
  const estilos = constructStyleTagsFromChunks(extractCriticalToChunks(html))
  return { html, estilos, head: coletor.meta ? headHtml(coletor.meta) : '', meta: coletor.meta }
}

// Todas as páginas do site, com a data de atualização usada no sitemap
export const paginas: { caminho: string; prioridade: number; data?: string; sitemap?: boolean }[] = [
  { caminho: '/', prioridade: 1 },
  ...areas.map((a) => ({ caminho: caminhoArea(a), prioridade: a.slug === 'aposentadoria-pcd' ? 0.9 : 0.8 })),
  { caminho: '/artigos', prioridade: 0.7 },
  ...artigos.map((a) => ({ caminho: `/artigos/${a.slug}`, prioridade: 0.6, data: a.atualizado ?? a.data })),
  // Na Mídia só entra no sitemap quando tiver participações ou fotos (src/content/midia.ts)
  { caminho: '/na-midia', prioridade: 0.5, sitemap: participacoes.length > 0 || galeria.length > 0 },
  { caminho: '/404', prioridade: 0, sitemap: false },
]
