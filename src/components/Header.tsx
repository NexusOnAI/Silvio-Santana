// Cabeçalho fixo de largura total: transparente sobre o topo escuro, sólido ao rolar.
// "Áreas de atuação" abre (com clique) um painel com as áreas do INSS e do Servidor Público.
// No celular, o botão abre um painel em tela cheia. Sem efeitos ao passar o mouse.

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
import { areasDoGrupo, caminhoArea, GRUPOS, type Grupo } from '../content/areas'
import { cores, fontes } from '../theme'
import { OAB } from '../config'

const LINKS = [
  { href: '/#sobre', rotulo: 'O escritório' },
  { href: '/#como-funciona', rotulo: 'Atendimento' },
  { href: '/artigos', rotulo: 'Artigos' },
  { href: '/#contato', rotulo: 'Contato' },
]

const linkNav = {
  position: 'relative',
  display: 'inline-flex',
  alignItems: 'center',
  gap: 0.5,
  height: '100%',
  px: 1.75,
  fontSize: '0.7rem',
  fontWeight: 700,
  letterSpacing: '0.16em',
  textTransform: 'uppercase',
  color: alpha(cores.marfim, 0.82),
  // Item ativo: traço bronze embaixo
  '&.ativo': { color: cores.marfim },
  '&.ativo::after': { content: '""', position: 'absolute', left: 14, right: 14, bottom: -1, height: '1px', bgcolor: cores.bronzeClaro },
} as const

export function Header() {
  const { pathname, hash } = useLocation()
  const [rolou, setRolou] = useState(false)
  const [mega, setMega] = useState(false)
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
    setMega(false)
    setMobile(false)
  }, [pathname, hash])

  // Fecha o painel com Esc ou clique fora
  useEffect(() => {
    if (!mega) return
    const esc = (e: KeyboardEvent) => e.key === 'Escape' && setMega(false)
    const fora = (e: MouseEvent) => !painel.current?.contains(e.target as Node) && setMega(false)
    window.addEventListener('keydown', esc)
    document.addEventListener('click', fora)
    return () => {
      window.removeEventListener('keydown', esc)
      document.removeEventListener('click', fora)
    }
  }, [mega])

  const emArea = pathname.startsWith('/areas/')
  const solido = rolou || mega

  return (
    <>
      <Box
        component="header"
        ref={painel}
        sx={{
          position: 'fixed',
          inset: '0 0 auto',
          zIndex: 1200,
          color: cores.marfim,
          bgcolor: solido ? cores.tinta : 'transparent',
          borderBottom: `1px solid ${solido ? alpha(cores.marfim, 0.08) : cores.linhaClara}`,
          transition: 'background-color .4s, border-color .4s',
        }}
      >
        <Container maxWidth="lg" sx={{ px: { xs: 2.5, md: 4 }, display: 'flex', alignItems: 'center', gap: 3, height: { xs: 68, md: rolou ? 72 : 84 }, transition: 'height .4s' }}>
          <Logo />

          {/* Navegação do computador */}
          <Box component="nav" aria-label="Principal" sx={{ display: { xs: 'none', lg: 'flex' }, alignSelf: 'stretch', alignItems: 'center', ml: 'auto' }}>
            <ButtonBase
              aria-expanded={mega}
              aria-controls="painel-areas"
              onClick={(e) => {
                e.stopPropagation()
                setMega((m) => !m)
              }}
              className={emArea || mega ? 'ativo' : undefined}
              sx={linkNav}
            >
              Áreas de atuação
              <Icon name="keyboard_arrow_down" sx={{ fontSize: 18, rotate: mega ? '180deg' : '0deg' }} />
            </ButtonBase>
            {LINKS.map((l) => (
              <ButtonBase
                key={l.href}
                href={l.href}
                className={l.href === pathname || (l.href === '/artigos' && pathname.startsWith('/artigos')) ? 'ativo' : undefined}
                sx={linkNav}
              >
                {l.rotulo}
              </ButtonBase>
            ))}
          </Box>

          <WhatsButton origem="cabecalho" size="small" sx={{ display: { xs: 'none', sm: 'inline-flex' }, ml: { sm: 'auto', lg: 1.5 } }}>
            Fale conosco
          </WhatsButton>

          <IconButton
            aria-label="Abrir menu"
            aria-expanded={mobile}
            onClick={() => setMobile(true)}
            sx={{ display: { lg: 'none' }, ml: { xs: 'auto', sm: 0 }, width: 44, height: 44, color: cores.marfim, border: `1px solid ${cores.linhaClara}` }}
          >
            <Icon name="menu" />
          </IconButton>
        </Container>

        {/* Painel de áreas */}
        <Box
          id="painel-areas"
          inert={!mega}
          sx={{
            display: { xs: 'none', lg: 'block' },
            position: 'absolute',
            top: '100%',
            left: 0,
            right: 0,
            bgcolor: cores.tinta,
            borderBottom: `1px solid ${alpha(cores.marfim, 0.08)}`,
            opacity: mega ? 1 : 0,
            visibility: mega ? 'visible' : 'hidden',
            transition: 'opacity .3s, visibility .3s',
          }}
        >
          <PainelAreas />
        </Box>
      </Box>

      <MenuMobile aberto={mobile} fechar={() => setMobile(false)} />
    </>
  )
}

function PainelAreas() {
  const coluna = (grupo: Grupo, colunas: number) => (
    <Box>
      <Typography variant="eyebrow" component="p" sx={{ color: cores.bronzeClaro, pb: 2, borderBottom: `1px solid ${cores.linhaClara}` }}>
        {GRUPOS[grupo].titulo}
      </Typography>
      <Box sx={{ display: 'grid', gridTemplateColumns: `repeat(${colunas}, minmax(0, 1fr))`, columnGap: 5 }}>
        {areasDoGrupo(grupo).map((a) => (
          <ButtonBase
            key={a.slug}
            href={caminhoArea(a)}
            sx={{ justifyContent: 'space-between', gap: 2, py: 1.75, borderBottom: `1px solid ${alpha(cores.marfim, 0.07)}`, textAlign: 'left' }}
          >
            <Typography sx={{ fontFamily: fontes.titulo, fontSize: '1.3rem', lineHeight: 1.2, color: cores.marfim }}>{a.tituloCurto}</Typography>
            <Icon name="east" sx={{ fontSize: 18, color: alpha(cores.marfim, 0.4) }} />
          </ButtonBase>
        ))}
      </Box>
    </Box>
  )

  return (
    <Container maxWidth="lg" sx={{ px: { xs: 2.5, md: 4 }, py: 5, display: 'grid', gridTemplateColumns: '2fr 1fr', gap: 8 }}>
      {coluna('inss', 2)}
      {coluna('servidor', 1)}
    </Container>
  )
}

function MenuMobile({ aberto, fechar }: { aberto: boolean; fechar: () => void }) {
  return (
    <Drawer
      anchor="right"
      open={aberto}
      onClose={fechar}
      slotProps={{ paper: { sx: { width: '100%', maxWidth: 520, bgcolor: cores.tinta, color: cores.marfim, borderRadius: 0 } } }}
    >
      <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', px: 2.5, height: 68, borderBottom: `1px solid ${cores.linhaClara}` }}>
        <Logo onClick={fechar} />
        <IconButton aria-label="Fechar menu" onClick={fechar} sx={{ color: cores.marfim, width: 44, height: 44, border: `1px solid ${cores.linhaClara}` }}>
          <Icon name="close" />
        </IconButton>
      </Box>

      <Box component="nav" aria-label="Menu" sx={{ px: 2.5, pb: 5, overflowY: 'auto' }}>
        {(['inss', 'servidor'] as Grupo[]).map((g) => (
          <Box key={g} sx={{ mt: 4 }}>
            <Typography variant="eyebrow" component="p" sx={{ color: cores.bronzeClaro, pb: 1.5 }}>
              {GRUPOS[g].titulo}
            </Typography>
            {areasDoGrupo(g).map((a) => (
              <ButtonBase
                key={a.slug}
                href={caminhoArea(a)}
                onClick={fechar}
                sx={{ width: '100%', justifyContent: 'space-between', py: 1.5, borderTop: `1px solid ${cores.linhaClara}`, fontFamily: fontes.titulo, fontSize: '1.3rem', textAlign: 'left' }}
              >
                {a.tituloCurto}
                <Icon name="east" sx={{ fontSize: 18, color: alpha(cores.marfim, 0.4) }} />
              </ButtonBase>
            ))}
          </Box>
        ))}

        <Box sx={{ mt: 5, display: 'grid' }}>
          {LINKS.map((l) => (
            <ButtonBase
              key={l.href}
              href={l.href}
              onClick={fechar}
              sx={{ justifyContent: 'flex-start', py: 1.25, fontSize: '0.78rem', fontWeight: 700, letterSpacing: '0.16em', textTransform: 'uppercase' }}
            >
              {l.rotulo}
            </ButtonBase>
          ))}
        </Box>

        <WhatsButton origem="menu-celular" fullWidth size="large" sx={{ mt: 4 }}>
          Analisar meu caso
        </WhatsButton>
        <Typography sx={{ mt: 2, fontSize: '0.8rem', color: alpha(cores.marfim, 0.5) }}>Silvio Santana · Advogado · {OAB}</Typography>
      </Box>
    </Drawer>
  )
}
