// Ponto de entrada no navegador. Se a página veio pré-renderizada, "hidrata" o HTML existente;
// em desenvolvimento (npm run dev), renderiza do zero.

import { StrictMode } from 'react'
import { createRoot, hydrateRoot } from 'react-dom/client'
import { BrowserRouter } from 'react-router'
import { CacheProvider } from '@emotion/react'
import '@fontsource-variable/manrope'
import '@fontsource/instrument-serif/400.css'
import '@fontsource/instrument-serif/400-italic.css'
import { App } from './App'
import { criarCacheEmotion } from './emotion'

const raiz = document.getElementById('root')!
const app = (
  <StrictMode>
    <CacheProvider value={criarCacheEmotion()}>
      <BrowserRouter>
        <App />
      </BrowserRouter>
    </CacheProvider>
  </StrictMode>
)

// Só hidrata se houver HTML pré-renderizado (em dev o #root contém apenas o comentário <!--app-html-->)
if (raiz.firstElementChild) hydrateRoot(raiz, app)
else createRoot(raiz).render(app)
