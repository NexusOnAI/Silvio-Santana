// Cabeçalho fixo branco, com o logo na cor original (preto).
// Menu: Início, Sobre, INSS, Servidor Público, Isenção de IR, Blog, Na Mídia e Contato.
// Isenção de IR é um link direto para a página da área (a categoria tem uma área só).
// INSS e Servidor Público abrem um painel com as áreas do grupo ao passar o mouse (ou com clique/toque).
// Links soltos, sem caixa; ao passar o mouse, o item ganha uma pílula bronze (efeito da landing page).
// No celular, o botão abre um painel em tela cheia.

import { useEffect, useRef, useState } from 'react'
import { useLocation } from 'react-router'
import Box from '@mui/material/Box'
import ButtonBase from '@mui/material/ButtonBase'
import Collapse from '@mui/material/Collapse'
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
import { INSTAGRAM, OAB, TELEFONE_TEXTO, WHATSAPP_NUMBER } from '../config'

type Item = { rotulo: string; href?: string; grupo?: Grupo }

const MENU: Item[] = [
  { rotulo: 'Início', href: '/' },
  { rotulo: 'Sobre', href: '/#sobre' },
  { rotulo: 'INSS', grupo: 'inss' },
  { rotulo: 'Servidor Público', grupo: 'servidor' },
  { rotulo: 'Isenção de IR', href: '/areas/isencao-ir-doenca-grave' },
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
  ['isencao-ir', 'Isenção de IR'],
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

      <MenuMobile aberto={mobile} fechar={() => setMobile(false)} ativo={ativo} pathname={pathname} />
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

// Menu do celular: links principais grandes, INSS e Servidor Público em sanfona (abre sozinha a do grupo
// da página atual), item ativo em dourado e o botão do WhatsApp fixo no rodapé, sempre à vista.
function MenuMobile({ aberto, fechar, ativo, pathname }: { aberto: boolean; fechar: () => void; ativo: string | null; pathname: string }) {
  const grupoAtual = pathname.startsWith('/areas/') ? (areaPorSlug(pathname.split('/')[2])?.grupo ?? null) : null
  const [expandido, setExpandido] = useState<Grupo | null>(grupoAtual)
  useEffect(() => {
    if (aberto) setExpandido(grupoAtual)
  }, [aberto, grupoAtual])

  // Entrada em cascata dos itens ao abrir
  const entrada = (i: number) => ({
    opacity: aberto ? 1 : 0,
    transform: aberto ? 'none' : 'translateX(16px)',
    transition: `opacity .5s ${easeOut} ${0.08 + i * 0.04}s, transform .5s ${easeOut} ${0.08 + i * 0.04}s`,
  })
  const linha = {
    width: '100%',
    justifyContent: 'space-between',
    gap: 2,
    minHeight: 60,
    fontFamily: fontes.titulo,
    fontSize: '1.6rem',
    lineHeight: 1.1,
    textAlign: 'left',
    color: cores.tinta,
    '&.ativo': { color: cores.dourado },
  } as const

  return (
    <Drawer
      anchor="right"
      open={aberto}
      onClose={fechar}
      slotProps={{
        paper: { sx: { width: '100%', maxWidth: 480, bgcolor: '#fff', color: cores.tinta, borderRadius: 0, display: 'flex', flexDirection: 'column' } },
        backdrop: { sx: { bgcolor: alpha(cores.tinta, 0.55), backdropFilter: 'blur(3px)' } },
      }}
    >
      {/* Topo: mesma altura do cabeçalho do site (com espaço para o entalhe do iPhone) */}
      <Box
        sx={{
          flexShrink: 0,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          px: 2.5,
          pt: 'env(safe-area-inset-top)',
          height: 'calc(68px + env(safe-area-inset-top))',
          borderBottom: `1px solid ${cores.linha}`,
        }}
      >
        <Logo claro={false} onClick={fechar} />
        <IconButton aria-label="Fechar menu" onClick={fechar} sx={{ color: cores.tinta, width: 44, height: 44, border: `1px solid ${cores.linha}` }}>
          <Icon name="close" />
        </IconButton>
      </Box>

      {/* Links (rolam se não couberem na tela) */}
      <Box component="nav" aria-label="Menu" sx={{ flex: 1, overflowY: 'auto', px: 2.5, py: 1 }}>
        <Box component="ul" sx={{ listStyle: 'none', m: 0, p: 0 }}>
          {MENU.map((item, i) => {
            const eAtivo = ativo === item.rotulo
            const rotulo = (
              <Box component="span" sx={{ display: 'inline-flex', alignItems: 'center', gap: eAtivo ? 1.5 : 0, transition: `gap .4s ${easeOut}` }}>
                {/* Traço dourado no item da página atual */}
                <Box component="span" sx={{ width: eAtivo ? 18 : 0, height: '2px', bgcolor: cores.dourado, transition: `width .4s ${easeOut}` }} />
                {item.rotulo}
              </Box>
            )
            return (
              <Box component="li" key={item.rotulo} sx={{ ...entrada(i), borderBottom: `1px solid ${cores.linha}` }}>
                {item.grupo ? (
                  <>
                    <ButtonBase
                      aria-expanded={expandido === item.grupo}
                      onClick={() => setExpandido((g) => (g === item.grupo ? null : item.grupo!))}
                      className={eAtivo ? 'ativo' : undefined}
                      sx={linha}
                    >
                      {rotulo}
                      <Icon
                        name="add"
                        sx={{ fontSize: 22, color: cores.bronzeEscuro, transition: `rotate .4s ${easeOut}`, rotate: expandido === item.grupo ? '45deg' : '0deg' }}
                      />
                    </ButtonBase>
                    <Collapse in={expandido === item.grupo} timeout={350}>
                      <Box sx={{ mb: 2, ml: 0.25, pl: 1.5, borderLeft: `1px solid ${alpha(cores.bronze, 0.45)}` }}>
                        {areasDoGrupo(item.grupo).map((a) => {
                          const atual = pathname === caminhoArea(a)
                          return (
                            <ButtonBase
                              key={a.slug}
                              href={caminhoArea(a)}
                              onClick={fechar}
                              aria-current={atual ? 'page' : undefined}
                              sx={{
                                width: '100%',
                                justifyContent: 'flex-start',
                                py: 1,
                                pl: 1,
                                fontSize: '1rem',
                                fontWeight: atual ? 700 : 500,
                                textAlign: 'left',
                                color: atual ? cores.dourado : alpha(cores.tinta, 0.75),
                              }}
                            >
                              {a.tituloCurto}
                            </ButtonBase>
                          )
                        })}
                      </Box>
                    </Collapse>
                  </>
                ) : (
                  <ButtonBase href={item.href!} onClick={fechar} className={eAtivo ? 'ativo' : undefined} sx={linha}>
                    {rotulo}
                    <Icon name="east" sx={{ fontSize: 18, color: alpha(cores.tinta, 0.3) }} />
                  </ButtonBase>
                )}
              </Box>
            )
          })}
        </Box>
      </Box>

      {/* Rodapé fixo: WhatsApp e contatos */}
      <Box sx={{ flexShrink: 0, px: 2.5, pt: 2.5, pb: 'calc(20px + env(safe-area-inset-bottom))', bgcolor: cores.areiaClara, borderTop: `1px solid ${cores.linha}` }}>
        <WhatsButton origem="menu-celular" fullWidth size="large">
          Analisar meu caso
        </WhatsButton>
        <Box sx={{ mt: 2, display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', gap: 1, fontSize: '0.82rem', color: 'text.secondary' }}>
          <ButtonBase href={`tel:+${WHATSAPP_NUMBER}`} sx={{ gap: 0.75, fontSize: 'inherit' }}>
            <Icon name="call" sx={{ fontSize: 16, color: cores.bronzeEscuro }} />
            {TELEFONE_TEXTO}
          </ButtonBase>
          <ButtonBase href={INSTAGRAM.url} target="_blank" rel="noopener" sx={{ gap: 0.75, fontSize: 'inherit' }}>
            <Icon name="public" sx={{ fontSize: 16, color: cores.bronzeEscuro }} />
            {INSTAGRAM.usuario}
          </ButtonBase>
        </Box>
        <Typography sx={{ mt: 1.25, fontSize: '0.74rem', color: alpha(cores.tinta, 0.45) }}>Silvio Santana · Advogado · {OAB}</Typography>
      </Box>
    </Drawer>
  )
}
