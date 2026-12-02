// Cabeçalho fixo branco, com o logo na cor original (preto).
// Menu: Início, Sobre, INSS, Servidor Público, Blog, Na Mídia e Contato.
// INSS e Servidor Público abrem um painel com as áreas do grupo ao passar o mouse (ou com clique/toque).
// Links soltos, sem caixa; ao passar o mouse, o item ganha uma pílula bronze (efeito da landing page).
// No celular, o botão abre um painel em tela cheia.

import { useEffect, useRef, useState } from 'react'
import { useLocation } from 'react-router'
import Box from '@mui/material/Box'
import ButtonBase from '@mui/material/ButtonBase'
import Container from '@mui/material/Container'
import Drawer from '@mui/material/Drawer'
import IconButton from '@mui/material/IconButton'
import Typography from '@mui/material/Typography'
import { alpha } from '@mui/material/styles'
import { Icon } from './Icon'
import { Logo } from './Logo'
import { WhatsButton } from './ui'
import { areaPorSlug, areasDoGrupo, caminhoArea, GRUPOS, type Grupo } from '../content/areas'
import { cores, easeOut, fontes } from '../theme'
import { OAB } from '../config'

type Item = { rotulo: string; href?: string; grupo?: Grupo }

const MENU: Item[] = [
  { rotulo: 'Início', href: '/' },
  { rotulo: 'Sobre', href: '/#sobre' },
  { rotulo: 'INSS', grupo: 'inss' },
  { rotulo: 'Servidor Público', grupo: 'servidor' },
  { rotulo: 'Blog', href: '/artigos' },
  { rotulo: 'Na Mídia', href: '/na-midia' },
  { rotulo: 'Contato', href: '/#contato' },
]

// Item da cápsula: pílula bronze ao passar o mouse, no item ativo e no menu aberto
const pilula = {
  display: 'inline-flex',
  alignItems: 'center',
  gap: 0.25,
  height: 38,
  px: 1.4,
  borderRadius: '999px',
  fontSize: '0.84rem',
  fontFamily: fontes.texto,
  fontWeight: 600,
  whiteSpace: 'nowrap',
  color: alpha(cores.tinta, 0.72),
  transition: `background-color .3s ${easeOut}, color .3s ${easeOut}`,
  '&:hover': { bgcolor: cores.bronzeClaro, color: cores.tinta },
  // Item ativo: mesma cor do botão "Analisar meu caso"
  '&.ativo': { bgcolor: cores.dourado, color: cores.sobreDourado },
} as const

// Seções da página inicial (id → item do menu), na ordem em que aparecem.
// Seções sem item próprio (Princípios, vídeo, Atendimento, Dúvidas) mantêm o item da seção anterior.
const SECOES_HOME: [string, string][] = [
  ['inicio', 'Início'],
  ['areas', 'INSS'],
  ['servidor', 'Servidor Público'],
  ['sobre', 'Sobre'],
  ['blog', 'Blog'],
  ['contato', 'Contato'],
]

// Qual item do menu corresponde à página atual
function itemAtivo(pathname: string, hash: string): string | null {
  if (pathname.startsWith('/areas/')) return GRUPOS[areaPorSlug(pathname.split('/')[2])?.grupo ?? 'inss'].titulo
  if (pathname.startsWith('/artigos')) return 'Blog'
  if (pathname.startsWith('/na-midia')) return 'Na Mídia'
  if (pathname === '/') return hash === '#sobre' ? 'Sobre' : hash === '#contato' ? 'Contato' : 'Início'
  return null
}

export function Header() {
  const { pathname, hash } = useLocation()
  const [rolou, setRolou] = useState(false)
  const [aberto, setAberto] = useState<Grupo | null>(null)
  const [mobile, setMobile] = useState(false)
  const painel = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const atualizar = () => setRolou(window.scrollY > 24)
    atualizar()
    window.addEventListener('scroll', atualizar, { passive: true })
    return () => window.removeEventListener('scroll', atualizar)
  }, [])

  // Fecha menus ao trocar de página
  useEffect(() => {
    setAberto(null)
    setMobile(false)
  }, [pathname, hash])

  // Fecha o painel com Esc ou clique fora
  useEffect(() => {
    if (!aberto) return
    const esc = (e: KeyboardEvent) => e.key === 'Escape' && setAberto(null)
    const fora = (e: MouseEvent) => !painel.current?.contains(e.target as Node) && setAberto(null)
    window.addEventListener('keydown', esc)
    document.addEventListener('click', fora)
    return () => {
      window.removeEventListener('keydown', esc)
      document.removeEventListener('click', fora)
    }
  }, [aberto])

  // Na página inicial, o item ativo acompanha a seção que está na tela
  const [secao, setSecao] = useState<string | null>(null)
  useEffect(() => {
    if (pathname !== '/') return setSecao(null)
    const atualizar = () => {
      // Seção ativa: a última cujo topo já passou de 40% da altura da tela
      const linha = window.innerHeight * 0.4
      let atual: string | null = null
      for (const [id, rotulo] of SECOES_HOME) {
        const el = document.getElementById(id)
        if (el && el.getBoundingClientRect().top <= linha) atual = rotulo
      }
      // No fim da página, a última seção (Contato) pode não chegar à linha
      if (window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 4) atual = 'Contato'
      setSecao(atual)
    }
    atualizar()
    window.addEventListener('scroll', atualizar, { passive: true })
    window.addEventListener('resize', atualizar)
    return () => {
      window.removeEventListener('scroll', atualizar)
      window.removeEventListener('resize', atualizar)
    }
  }, [pathname])

  const ativo = secao ?? itemAtivo(pathname, hash)

  return (
    <>
      <Box
        component="header"
        ref={painel}
        sx={{
          position: 'fixed',
          inset: '0 0 auto',
          zIndex: 1200,
          color: cores.tinta,
          bgcolor: '#fff',
          borderBottom: `1px solid ${cores.linha}`,
          boxShadow: rolou || aberto ? `0 8px 30px ${alpha(cores.tinta, 0.08)}` : 'none',
          transition: 'box-shadow .4s',
        }}
        // Fecha o painel quando o mouse sai do cabeçalho (o painel fica dentro dele)
        onPointerLeave={(e) => e.pointerType === 'mouse' && setAberto(null)}
      >
        <Container maxWidth="lg" sx={{ px: { xs: 2.5, md: 4 }, display: 'flex', alignItems: 'center', gap: { xs: 3, lg: 2 }, height: { xs: 68, md: rolou ? 72 : 84 }, transition: 'height .4s' }}>
          <Logo claro={false} />

          {/* Navegação do computador */}
          <Box
            component="nav"
            aria-label="Principal"
            sx={{
              display: { xs: 'none', lg: 'flex' },
              alignItems: 'center',
              gap: 0.25,
              ml: 'auto',
            }}
          >
            {MENU.map((item) =>
              item.grupo ? (
                <ButtonBase
                  key={item.rotulo}
                  aria-expanded={aberto === item.grupo}
                  aria-controls="painel-areas"
                  onPointerEnter={(e) => e.pointerType === 'mouse' && setAberto(item.grupo!)}
                  onClick={(e) => {
                    e.stopPropagation()
                    // Com o mouse o painel já abre ao passar por cima; o clique só garante que fique aberto
                    setAberto(item.grupo!)
                  }}
                  className={ativo === item.rotulo || aberto === item.grupo ? 'ativo' : undefined}
                  sx={pilula}
                >
                  {item.rotulo}
                  <Icon name="keyboard_arrow_down" sx={{ fontSize: 18, mr: -0.5, rotate: aberto === item.grupo ? '180deg' : '0deg', transition: 'rotate .3s' }} />
                </ButtonBase>
              ) : (
                <ButtonBase
                  key={item.rotulo}
                  href={item.href!}
                  onPointerEnter={(e) => e.pointerType === 'mouse' && setAberto(null)}
                  className={ativo === item.rotulo ? 'ativo' : undefined}
                  sx={pilula}
                >
                  {item.rotulo}
                </ButtonBase>
              )
            )}
          </Box>

          <WhatsButton origem="cabecalho" size="small" sx={{ display: { xs: 'none', sm: 'inline-flex' }, ml: { sm: 'auto', lg: 0 } }}>
            Analisar meu caso
          </WhatsButton>

          <IconButton
            aria-label="Abrir menu"
            aria-expanded={mobile}
            onClick={() => setMobile(true)}
            sx={{ display: { lg: 'none' }, ml: { xs: 'auto', sm: 0 }, width: 44, height: 44, color: cores.tinta, border: `1px solid ${cores.linha}` }}
          >
            <Icon name="menu" />
          </IconButton>
        </Container>

        {/* Painel de áreas do grupo aberto */}
        <Box
          id="painel-areas"
          inert={!aberto}
          sx={{
            display: { xs: 'none', lg: 'block' },
            position: 'absolute',
            top: '100%',
            left: 0,
            right: 0,
            bgcolor: '#fff',
            borderTop: `1px solid ${cores.linha}`,
            borderBottom: `1px solid ${cores.linha}`,
            boxShadow: `0 24px 40px ${alpha(cores.tinta, 0.08)}`,
            opacity: aberto ? 1 : 0,
            visibility: aberto ? 'visible' : 'hidden',
            transition: 'opacity .3s, visibility .3s',
          }}
        >
          {aberto && <PainelAreas grupo={aberto} />}
        </Box>
      </Box>

      <MenuMobile aberto={mobile} fechar={() => setMobile(false)} />
    </>
  )
}

function PainelAreas({ grupo }: { grupo: Grupo }) {
  const lista = areasDoGrupo(grupo)
  const colunas = lista.length > 4 ? 3 : lista.length
  return (
    <Container maxWidth="lg" sx={{ px: { xs: 2.5, md: 4 }, py: 5, display: 'grid', gridTemplateColumns: '1fr 3fr', gap: 8 }}>
      <Box>
        <Typography variant="eyebrow" component="p" sx={{ color: cores.bronzeEscuro }}>
          Áreas de atuação
        </Typography>
        <Typography sx={{ mt: 1.5, fontFamily: fontes.titulo, fontSize: '2rem', lineHeight: 1.1 }}>{GRUPOS[grupo].titulo}</Typography>
        <Typography sx={{ mt: 1, fontSize: '0.86rem', color: 'text.secondary' }}>{GRUPOS[grupo].subtitulo}</Typography>
      </Box>
      <Box sx={{ display: 'grid', gridTemplateColumns: `repeat(${colunas}, minmax(0, 1fr))`, columnGap: 5, alignContent: 'start' }}>
        {lista.map((a) => (
          <ButtonBase
            key={a.slug}
            href={caminhoArea(a)}
            sx={{
              justifyContent: 'space-between',
              gap: 2,
              py: 1.75,
              borderBottom: `1px solid ${cores.linha}`,
              textAlign: 'left',
              '& .seta': { transition: `transform .3s ${easeOut}, color .3s` },
              '&:hover .seta': { transform: 'translateX(4px)', color: cores.bronzeEscuro },
            }}
          >
            <Typography sx={{ fontFamily: fontes.titulo, fontSize: '1.3rem', lineHeight: 1.2 }}>{a.tituloCurto}</Typography>
            <Icon name="east" className="seta" sx={{ fontSize: 18, color: alpha(cores.tinta, 0.35) }} />
          </ButtonBase>
        ))}
      </Box>
    </Container>
  )
}

function MenuMobile({ aberto, fechar }: { aberto: boolean; fechar: () => void }) {
  const linkSimples = (item: Item) => (
    <ButtonBase
      key={item.rotulo}
      href={item.href!}
      onClick={fechar}
      sx={{ width: '100%', justifyContent: 'space-between', py: 1.75, borderTop: `1px solid ${cores.linha}`, fontFamily: fontes.titulo, fontSize: '1.45rem', textAlign: 'left' }}
    >
      {item.rotulo}
      <Icon name="east" sx={{ fontSize: 18, color: alpha(cores.tinta, 0.35) }} />
    </ButtonBase>
  )

  return (
    <Drawer
      anchor="right"
      open={aberto}
      onClose={fechar}
      slotProps={{ paper: { sx: { width: '100%', maxWidth: 520, bgcolor: '#fff', color: cores.tinta, borderRadius: 0 } } }}
    >
      <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', px: 2.5, height: 68, borderBottom: `1px solid ${cores.linha}` }}>
        <Logo claro={false} onClick={fechar} />
        <IconButton aria-label="Fechar menu" onClick={fechar} sx={{ color: cores.tinta, width: 44, height: 44, border: `1px solid ${cores.linha}` }}>
          <Icon name="close" />
        </IconButton>
      </Box>

      <Box component="nav" aria-label="Menu" sx={{ px: 2.5, pt: 2, pb: 5, overflowY: 'auto' }}>
        {MENU.map((item) =>
          item.grupo ? (
            <Box key={item.rotulo} sx={{ py: 2, borderTop: `1px solid ${cores.linha}` }}>
              <Typography variant="eyebrow" component="p" sx={{ color: cores.bronzeEscuro, pb: 1 }}>
                {item.rotulo}
              </Typography>
              {areasDoGrupo(item.grupo).map((a) => (
                <ButtonBase
                  key={a.slug}
                  href={caminhoArea(a)}
                  onClick={fechar}
                  sx={{ width: '100%', justifyContent: 'flex-start', py: 0.9, fontSize: '0.98rem', color: alpha(cores.tinta, 0.8), textAlign: 'left' }}
                >
                  {a.tituloCurto}
                </ButtonBase>
              ))}
            </Box>
          ) : (
            linkSimples(item)
          )
        )}

        <WhatsButton origem="menu-celular" fullWidth size="large" sx={{ mt: 4 }}>
          Analisar meu caso
        </WhatsButton>
        <Typography sx={{ mt: 2, fontSize: '0.8rem', color: 'text.secondary' }}>Silvio Santana · Advogado · {OAB}</Typography>
      </Box>
    </Drawer>
  )
}
