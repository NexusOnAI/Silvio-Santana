// Peças reutilizáveis: botão de WhatsApp, título de seção, revelação ao rolar, seção com fundo,
// ícone e lista. Linguagem institucional: cantos retos, linhas finas, sem efeitos ao passar o mouse.

import { useEffect, useRef, useState, type ReactNode } from 'react'
import Box, { type BoxProps } from '@mui/material/Box'
import Button, { type ButtonProps } from '@mui/material/Button'
import Container from '@mui/material/Container'
import Typography from '@mui/material/Typography'
import { alpha } from '@mui/material/styles'
import { WhatsAppIcon, Icon } from './Icon'
import { linkWhatsApp, track } from '../lib/analytics'
import { cores, easeOut } from '../theme'

// ---------- Botão de WhatsApp ----------
// "origem" identifica o botão no Analytics (evento generate_lead).
// tom: "bronze" (dourado, padrão), "claro" (marfim, para fundos escuros), "escuro" (tinta, para fundos claros)
export function WhatsButton({
  origem,
  mensagem,
  children = 'Analisar meu caso',
  tom = 'bronze',
  ...props
}: { origem: string; mensagem?: string; tom?: 'bronze' | 'verde' | 'claro' | 'escuro' } & Omit<ButtonProps, 'href'>) {
  const estilos = {
    bronze: {},
    verde: {},
    claro: { bgcolor: cores.marfim, color: cores.tinta, '&:hover': { bgcolor: cores.marfim } },
    escuro: { bgcolor: cores.tinta, color: cores.marfim, '&:hover': { bgcolor: cores.tinta } },
  }[tom]
  return (
    <Button
      component="a"
      variant="contained"
      color="primary"
      href={linkWhatsApp(mensagem)}
      target="_blank"
      rel="noopener"
      onClick={() => track('generate_lead', { origem })}
      startIcon={<WhatsAppIcon sx={{ fontSize: '1.05rem !important' }} />}
      {...props}
      sx={[estilos, ...(Array.isArray(props.sx) ? props.sx : [props.sx])]}
    >
      {children}
    </Button>
  )
}

// ---------- Foto dos cards em duas resoluções ----------
// O navegador escolhe: 800 px no celular e 1600 px em telas grandes ou de alta densidade (retina).
// "sizes" informa a largura com que a foto aparece na tela.
export const fotoCard = (nome: string, sizes: string) => ({
  src: `/images/cards/${nome}.webp`,
  srcSet: `/images/cards/${nome}-800.webp 800w, /images/cards/${nome}.webp 1600w`,
  sizes,
})

// ---------- Rótulo pequeno acima dos títulos ----------
// centro: true = sempre centralizado; 'celular' = centralizado só no celular
export function Eyebrow({ children, claro, centro }: { children: ReactNode; claro?: boolean; centro?: boolean | 'celular' }) {
  const linha = { content: '""', width: 32, height: '1px', bgcolor: 'currentColor' }
  return (
    <Typography
      variant="eyebrow"
      component="p"
      sx={{
        display: 'flex',
        alignItems: 'center',
        gap: 1.5,
        color: claro ? cores.bronzeClaro : cores.bronzeEscuro,
        justifyContent: centro === 'celular' ? { xs: 'center', sm: 'flex-start' } : centro ? 'center' : 'flex-start',
        '&::before': linha,
        ...(centro === true && { '&::after': linha }),
        ...(centro === 'celular' && { '&::after': { ...linha, display: { xs: 'block', sm: 'none' } } }),
      }}
    >
      {children}
    </Typography>
  )
}

// ---------- Título de seção (rótulo + título + texto) ----------
export function SectionHeading({
  eyebrow,
  title,
  text,
  claro,
  centro,
  maxWidth = 720,
  as = 'h2',
}: {
  eyebrow?: ReactNode
  title: ReactNode
  text?: ReactNode
  claro?: boolean
  centro?: boolean
  maxWidth?: number
  as?: 'h1' | 'h2'
}) {
  return (
    <Reveal sx={{ maxWidth, mx: centro ? 'auto' : 0, textAlign: centro ? 'center' : 'left' }}>
      {eyebrow && <Eyebrow claro={claro} centro={centro}>{eyebrow}</Eyebrow>}
      <Typography variant="h2" component={as} sx={{ mt: eyebrow ? 2 : 0, color: claro ? cores.marfim : 'text.primary' }}>
        {title}
      </Typography>
      {text && (
        <Typography sx={{ mt: 2.5, color: claro ? alpha(cores.marfim, 0.7) : 'text.secondary', fontSize: { md: '1.04rem' } }}>
          {text}
        </Typography>
      )}
    </Reveal>
  )
}

// ---------- Revelação ao rolar ----------
// O conteúdo aparece suavemente ao entrar na tela. Sem JavaScript (sem a classe .js no <html>), aparece normalmente.
let observador: IntersectionObserver | null = null
const callbacks = new WeakMap<Element, () => void>()
function observar(el: Element, cb: () => void) {
  if (typeof IntersectionObserver === 'undefined') return cb()
  observador ??= new IntersectionObserver(
    (entries) =>
      entries.forEach((e) => {
        if (!e.isIntersecting) return
        callbacks.get(e.target)?.()
        observador!.unobserve(e.target)
      }),
    { rootMargin: '0px 0px -6% 0px', threshold: 0.08 }
  )
  callbacks.set(el, cb)
  observador.observe(el)
}

export function useNaTela<T extends Element>() {
  const ref = useRef<T>(null)
  const [visivel, setVisivel] = useState(false)
  useEffect(() => {
    if (ref.current) observar(ref.current, () => setVisivel(true))
  }, [])
  return [ref, visivel] as const
}

export function Reveal({ delay = 0, children, ...props }: { delay?: number } & BoxProps) {
  const [ref, visivel] = useNaTela<HTMLDivElement>()
  return (
    <Box
      ref={ref}
      data-reveal=""
      className={visivel ? 'is-visible' : undefined}
      style={{ '--reveal-delay': `${Math.min(delay, 6) * 70}ms` } as React.CSSProperties}
      {...props}
    >
      {children}
    </Box>
  )
}

// CSS global da revelação (usado em App.tsx)
export const estilosReveal = {
  '.js [data-reveal]': {
    opacity: 0,
    transform: 'translateY(14px)',
    transition: `opacity 1s ${easeOut} var(--reveal-delay, 0ms), transform 1s ${easeOut} var(--reveal-delay, 0ms)`,
  },
  '.js [data-reveal].is-visible': { opacity: 1, transform: 'none' },
  '@media (prefers-reduced-motion: reduce)': { '.js [data-reveal]': { opacity: 1, transform: 'none' } },
}

// ---------- Seção com fundo e espaçamento padrão ----------
type Fundo = 'marfim' | 'branco' | 'escuro' | 'areia'
const fundos: Record<Fundo, object> = {
  marfim: { bgcolor: cores.marfim },
  branco: { bgcolor: '#fff' },
  areia: { bgcolor: cores.areiaClara },
  escuro: { bgcolor: cores.grafite, color: cores.marfim },
}

export function Secao({
  fundo = 'marfim',
  children,
  py = { xs: 10, md: 15 },
  maxWidth = 'lg',
  ...props
}: { fundo?: Fundo; maxWidth?: 'md' | 'lg' | 'xl' | false; py?: number | { xs?: number; md?: number } } & BoxProps) {
  return (
    <Box component="section" {...props} sx={[{ position: 'relative', py }, fundos[fundo], ...(Array.isArray(props.sx) ? props.sx : [props.sx])]}>
      <Container maxWidth={maxWidth} sx={{ px: { xs: 2.5, md: 4 } }}>
        {children}
      </Container>
    </Box>
  )
}

// ---------- Ícone simples, em bronze ----------
export function IconeTonal({
  name,
  tamanho = 52,
  escuro,
  filled,
}: {
  name: Parameters<typeof Icon>[0]['name']
  tamanho?: number
  escuro?: boolean
  filled?: boolean
}) {
  return (
    <Icon
      name={name}
      filled={filled}
      className="icone-tonal"
      sx={{ flexShrink: 0, fontSize: Math.round(tamanho * 0.58), color: escuro ? cores.bronzeClaro : cores.bronzeEscuro }}
    />
  )
}

// ---------- Lista com marcador ----------
export function ListaCheck({ itens, claro }: { itens: ReactNode[]; claro?: boolean }) {
  return (
    <Box component="ul" sx={{ listStyle: 'none', p: 0, m: 0 }}>
      {itens.map((item, i) => (
        <Box
          component="li"
          key={i}
          sx={{
            display: 'flex',
            gap: 2,
            alignItems: 'flex-start',
            py: 1.5,
            borderTop: `1px solid ${claro ? cores.linhaClara : cores.linha}`,
            '&:last-of-type': { borderBottom: `1px solid ${claro ? cores.linhaClara : cores.linha}` },
          }}
        >
          <Icon name="check" sx={{ mt: '3px', fontSize: 18, flexShrink: 0, color: claro ? cores.bronzeClaro : cores.bronzeEscuro }} />
          <Typography sx={{ color: claro ? alpha(cores.marfim, 0.85) : 'text.primary', fontSize: '0.96rem', lineHeight: 1.6 }}>{item}</Typography>
        </Box>
      ))}
    </Box>
  )
}
