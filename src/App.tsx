// Estrutura comum a todas as páginas (tema, cabeçalho, rodapé, widget de WhatsApp) e as rotas do site.

import { useEffect, useRef } from 'react'
import { Route, Routes, useLocation } from 'react-router'
import CssBaseline from '@mui/material/CssBaseline'
import GlobalStyles from '@mui/material/GlobalStyles'
import { ThemeProvider } from '@mui/material/styles'
import { theme } from './theme'
import { Header } from './components/Header'
import { Footer } from './components/Footer'
import { WhatsAppWidget } from './components/WhatsAppWidget'
import { estilosReveal } from './components/ui'
import { iniciarAnalytics } from './lib/analytics'
import { Home } from './pages/Home'
import { AreaPage } from './pages/AreaPage'
import { AposentadoriaPcd } from './pages/AposentadoriaPcd'
import { AuxilioAcidente } from './pages/AuxilioAcidente'
import { IsencaoIr } from './pages/IsencaoIr'
import { Artigos } from './pages/Artigos'
import { ArtigoPage } from './pages/ArtigoPage'
import { NaMidia } from './pages/NaMidia'
import { NaoEncontrada } from './pages/NaoEncontrada'

// Rola para o topo ao trocar de página, ou até a seção quando o link tem #
// "key" muda a cada clique em link, mesmo para o endereço atual (ex.: clicar no logo ou em "Início"
// já estando na página inicial). Sem ele, a tela não subia nesses casos.
function Rolagem() {
  const { pathname, hash, key } = useLocation()
  const paginaAnterior = useRef(pathname)
  // Atenção: nada de "return" com scrollIntoView/scrollTo aqui. Nos navegadores atuais eles devolvem uma Promise,
  // e o React tentaria executá-la como função de limpeza, derrubando a página (tela branca).
  useEffect(() => {
    // Na mesma página a subida é suave; ao trocar de página, vai direto ao topo
    const mesmaPagina = paginaAnterior.current === pathname
    paginaAnterior.current = pathname
    const alvo = hash ? document.getElementById(hash.slice(1)) : null
    if (alvo) alvo.scrollIntoView({ behavior: 'smooth' })
    else window.scrollTo({ top: 0, behavior: mesmaPagina ? 'smooth' : 'instant' })
  }, [pathname, hash, key])
  return null
}

export function App() {
  useEffect(() => {
    iniciarAnalytics()
    // Dificulta a cópia casual de fotos e vídeos (botão direito e arrastar)
    const menu = (e: MouseEvent) => (e.target as HTMLElement).closest('img, video') && e.preventDefault()
    document.addEventListener('contextmenu', menu)
    document.addEventListener('dragstart', menu)
    // Bloqueia o zoom de pinça no iPhone (o Safari ignora o user-scalable=no do viewport)
    const semZoom = (e: Event) => e.preventDefault()
    document.addEventListener('gesturestart', semZoom)
    document.addEventListener('gesturechange', semZoom)
    return () => {
      document.removeEventListener('contextmenu', menu)
      document.removeEventListener('dragstart', menu)
      document.removeEventListener('gesturestart', semZoom)
      document.removeEventListener('gesturechange', semZoom)
    }
  }, [])

  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />
      <GlobalStyles styles={estilosReveal} />
      <Rolagem />
      <Header />
      <main id="conteudo">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/areas/aposentadoria-pcd" element={<AposentadoriaPcd />} />
          <Route path="/areas/auxilio-acidente" element={<AuxilioAcidente />} />
          <Route path="/areas/isencao-ir-doenca-grave" element={<IsencaoIr />} />
          <Route path="/areas/:slug" element={<AreaPage />} />
          <Route path="/artigos" element={<Artigos />} />
          <Route path="/artigos/:slug" element={<ArtigoPage />} />
          <Route path="/na-midia" element={<NaMidia />} />
          <Route path="*" element={<NaoEncontrada />} />
        </Routes>
      </main>
      <Footer />
      <WhatsAppWidget />
    </ThemeProvider>
  )
}
