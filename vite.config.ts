import { existsSync } from 'node:fs'
import { join } from 'node:path'
import { defineConfig, type Plugin } from 'vite'
import react from '@vitejs/plugin-react'

// No npm run preview, serve o HTML pré-renderizado de cada endereço (ex.: /areas/bpc-loas → dist/areas/bpc-loas/index.html),
// como o Nginx faz em produção. Sem isso, o preview devolveria sempre o index.html da página inicial.
function paginasPreRenderizadas(): Plugin {
  return {
    name: 'paginas-pre-renderizadas',
    configurePreviewServer(server) {
      server.middlewares.use((req, _res, next) => {
        const caminho = (req.url ?? '/').split('?')[0]
        if (caminho !== '/' && !caminho.includes('.') && existsSync(join('dist', caminho, 'index.html'))) {
          req.url = `${caminho.replace(/\/$/, '')}/index.html`
        } else if (caminho !== '/' && !caminho.includes('.') && existsSync(join('dist', '404.html'))) {
          req.url = '/404.html'
        }
        next()
      })
    },
  }
}

// React + TypeScript. O build tem três passos (ver package.json):
// 1. vite build                      → site para o navegador, em dist/
// 2. vite build --ssr ...            → versão de servidor, em dist-ssr/ (usada só no passo 3)
// 3. node scripts/prerender.mjs      → gera o HTML de cada página, sitemap.xml e robots.txt
export default defineConfig({
  plugins: [react(), paginasPreRenderizadas()],
  // Material UI e Emotion entram no pacote do servidor (evita problemas de ESM/CommonJS no Node)
  ssr: { noExternal: ['@mui/material', '@mui/system', '@mui/utils', '@mui/styled-engine', '@emotion/react', '@emotion/styled', '@emotion/cache'] },
})
