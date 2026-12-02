// Tema do Material UI com linguagem institucional de escritório de advocacia de alto padrão:
// cantos retos, linhas finas, muito espaço em branco, tipografia editorial e nenhum efeito ao passar o mouse.
// Paleta tirada do logo e das fotos do Silvio: tinta (preto esverdeado), marfim, areia e bronze.

import { createTheme } from '@mui/material/styles'
import { LinkBehavior } from './components/LinkBehavior'

// Cores fixas da marca (também usadas fora do tema)
export const cores = {
  tinta: '#0e1110',
  grafite: '#171b1a',
  grafiteClaro: '#222826',
  marfim: '#f6f3ed',
  areia: '#e9e2d6',
  areiaClara: '#f1ece3',
  bronze: '#b8935a',
  bronzeClaro: '#d6b77f',
  bronzeEscuro: '#7a5c2e',
  pedra: '#5d625f',
  whatsapp: '#1f9d55',
  whatsappEscuro: '#178048',
  // Dourado dos botões e selos, com texto branco (contraste ~5:1)
  dourado: '#86662f',
  douradoHover: '#86662f',
  sobreDourado: '#fff',
  // Linhas finas
  linha: 'rgb(14 17 16 / 0.12)',
  linhaClara: 'rgb(246 243 237 / 0.14)',
} as const

export const fontes = {
  texto: '"Manrope Variable", "Manrope", ui-sans-serif, system-ui, sans-serif',
  titulo: '"Instrument Serif", Georgia, "Times New Roman", serif',
}

export const easeOut = 'cubic-bezier(0.22, 1, 0.36, 1)'
export const easeEmphasized = 'cubic-bezier(0.2, 0, 0, 1)'

declare module '@mui/material/styles' {
  interface Palette {
    ink: Palette['primary']
    surface: { container: string; containerHigh: string; dim: string; inverse: string }
  }
  interface PaletteOptions {
    ink?: PaletteOptions['primary']
    surface?: { container: string; containerHigh: string; dim: string; inverse: string }
  }
  interface TypographyVariants {
    display: React.CSSProperties
    eyebrow: React.CSSProperties
  }
  interface TypographyVariantsOptions {
    display?: React.CSSProperties
    eyebrow?: React.CSSProperties
  }
}
declare module '@mui/material/Typography' {
  interface TypographyPropsVariantOverrides {
    display: true
    eyebrow: true
  }
}
declare module '@mui/material/Button' {
  interface ButtonPropsColorOverrides {
    ink: true
  }
  interface ButtonPropsVariantOverrides {
    tonal: true
  }
}

const tituloBase = {
  fontFamily: fontes.titulo,
  fontWeight: 400,
  letterSpacing: '-0.005em',
  textWrap: 'balance',
} as const

let theme = createTheme({
  cssVariables: true,
  palette: {
    mode: 'light',
    primary: { main: cores.bronze, light: cores.bronzeClaro, dark: cores.bronzeEscuro, contrastText: cores.sobreDourado },
    secondary: { main: cores.grafite, contrastText: cores.marfim },
    ink: { main: cores.tinta, light: cores.grafiteClaro, dark: '#000', contrastText: cores.marfim },
    success: { main: cores.whatsapp, dark: cores.whatsappEscuro, contrastText: '#fff' },
    background: { default: cores.marfim, paper: '#fff' },
    text: { primary: cores.tinta, secondary: cores.pedra },
    divider: cores.linha,
    surface: { container: cores.areiaClara, containerHigh: cores.areia, dim: '#ebe6dc', inverse: cores.grafite },
  },
  // Cantos retos em todo o site
  shape: { borderRadius: 0 },
  typography: {
    fontFamily: fontes.texto,
    fontSize: 15,
    display: { ...tituloBase, fontSize: 'clamp(2.6rem, 6.4vw, 5.4rem)', lineHeight: 1.04, letterSpacing: '-0.015em' },
    h1: { ...tituloBase, fontSize: 'clamp(2.3rem, 4.6vw, 3.8rem)', lineHeight: 1.08, letterSpacing: '-0.012em' },
    h2: { ...tituloBase, fontSize: 'clamp(1.95rem, 3.4vw, 2.9rem)', lineHeight: 1.1 },
    h3: { ...tituloBase, fontSize: 'clamp(1.45rem, 2.2vw, 1.8rem)', lineHeight: 1.18 },
    h4: { fontFamily: fontes.texto, fontWeight: 700, fontSize: '1.05rem', lineHeight: 1.35 },
    h5: { fontFamily: fontes.texto, fontWeight: 700, fontSize: '1rem', lineHeight: 1.35 },
    h6: { fontFamily: fontes.texto, fontWeight: 700, fontSize: '0.95rem', lineHeight: 1.35 },
    eyebrow: {
      fontFamily: fontes.texto,
      fontSize: '0.72rem',
      fontWeight: 700,
      letterSpacing: '0.22em',
      textTransform: 'uppercase',
      lineHeight: 1.4,
    },
    body1: { fontSize: '1rem', lineHeight: 1.75 },
    body2: { fontSize: '0.92rem', lineHeight: 1.7 },
    button: { textTransform: 'uppercase', fontWeight: 700, letterSpacing: '0.12em' },
  },
})

// Remove qualquer mudança visual ao passar o mouse
const semHover = { '&:hover': { backgroundColor: 'inherit' } }

theme = createTheme(theme, {
  components: {
    MuiCssBaseline: {
      styleOverrides: {
        body: { overflowX: 'hidden' },
        // Barra de rolagem oculta (a rolagem continua funcionando)
        // touchAction: só rolagem (sem zoom de pinça nem de toque duplo, que empurravam a página para o lado)
        html: { scrollBehavior: 'smooth', scrollPaddingTop: '6rem', WebkitTextSizeAdjust: '100%', scrollbarWidth: 'none', touchAction: 'pan-x pan-y' },
        '::-webkit-scrollbar': { display: 'none' },
        '::selection': { background: cores.bronzeClaro, color: cores.tinta },
        ':focus-visible': { outline: `2px solid ${cores.bronze}`, outlineOffset: 3 },
        'img, video': { WebkitUserDrag: 'none', userSelect: 'none', WebkitTouchCallout: 'none' },
        a: { color: 'inherit', textDecoration: 'none' },
        '@media (prefers-reduced-motion: reduce)': {
          html: { scrollBehavior: 'auto' },
          '*, *::before, *::after': { animationDuration: '0.01ms !important', transitionDuration: '0.01ms !important' },
        },
      },
    },
    MuiButtonBase: { defaultProps: { LinkComponent: LinkBehavior, disableRipple: true, disableTouchRipple: true } },
    MuiLink: { defaultProps: { component: LinkBehavior } },
    MuiButton: {
      defaultProps: { disableElevation: true, disableRipple: true },
      styleOverrides: {
        root: {
          borderRadius: 0,
          paddingInline: '1.6rem',
          minHeight: 50,
          fontSize: '0.74rem',
          transition: 'none',
        },
        sizeSmall: { minHeight: 40, paddingInline: '1.1rem', fontSize: '0.68rem' },
        sizeLarge: { minHeight: 56, paddingInline: '2rem', fontSize: '0.78rem' },
        outlined: { borderColor: 'currentColor', borderWidth: 1, '&:hover': { borderColor: 'currentColor', backgroundColor: 'transparent' } },
        text: { '&:hover': { backgroundColor: 'transparent' } },
        startIcon: { marginRight: 10 },
        endIcon: { marginLeft: 10 },
      },
      variants: [
        {
          // Botão principal: dourado sólido com texto branco
          props: { variant: 'contained', color: 'primary' },
          style: { backgroundColor: cores.dourado, color: cores.sobreDourado, '&:hover': { backgroundColor: cores.dourado } },
        },
        {
          // Botão secundário em fundo claro: contorno bronze
          props: { variant: 'tonal' },
          style: {
            border: `1px solid ${cores.bronzeEscuro}`,
            color: cores.bronzeEscuro,
            '&:hover': { backgroundColor: 'transparent' },
          },
        },
      ],
    },
    MuiIconButton: { defaultProps: { disableRipple: true }, styleOverrides: { root: { borderRadius: 0, ...semHover } } },
    MuiPaper: { styleOverrides: { rounded: { borderRadius: 0 } } },
    MuiChip: { styleOverrides: { root: { borderRadius: 0, fontWeight: 700 } } },
    MuiAccordion: {
      defaultProps: { disableGutters: true, elevation: 0, square: true },
      styleOverrides: {
        root: {
          backgroundColor: 'transparent',
          borderBottom: `1px solid ${cores.linha}`,
          '&::before': { display: 'none' },
        },
      },
    },
    MuiAccordionSummary: {
      styleOverrides: {
        root: { minHeight: 72, paddingInline: 0, '&:hover': { backgroundColor: 'transparent' } },
        content: { marginBlock: 20 },
      },
    },
    MuiAccordionDetails: { styleOverrides: { root: { paddingInline: 0, paddingTop: 0, paddingBottom: 24 } } },
    MuiBreadcrumbs: { styleOverrides: { separator: { opacity: 0.5 } } },
  },
})

export { theme }
