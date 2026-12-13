// Blocos de página usados em mais de um lugar: topo das páginas internas, FAQ, passo a passo,
// card de área, card de artigo, chamada final e autor. Linguagem institucional, sem efeitos ao passar o mouse.

import type { ReactNode } from 'react'
import Accordion from '@mui/material/Accordion'
import AccordionDetails from '@mui/material/AccordionDetails'
import AccordionSummary from '@mui/material/AccordionSummary'
import Box from '@mui/material/Box'
import Breadcrumbs from '@mui/material/Breadcrumbs'
import ButtonBase from '@mui/material/ButtonBase'
import Container from '@mui/material/Container'
import Typography from '@mui/material/Typography'
import { alpha } from '@mui/material/styles'
import { Icon, type IconName } from './Icon'
import { Eyebrow, IconeTonal, Reveal, Secao, SectionHeading, WhatsButton } from './ui'
import { caminhoArea, type Area } from '../content/areas'
import type { Artigo } from '../content/artigos'
import { cores, fontes } from '../theme'
import { OAB } from '../config'

// Link de texto com seta (ex.: "Saiba mais →")
export function LinkSeta({ children, claro }: { children: ReactNode; claro?: boolean }) {
  return (
    <Box
      component="span"
      sx={{
        display: 'inline-flex',
        alignItems: 'center',
        gap: 1,
        fontSize: '0.7rem',
        fontWeight: 700,
        letterSpacing: '0.16em',
        textTransform: 'uppercase',
        color: claro ? cores.bronzeClaro : cores.bronzeEscuro,
      }}
    >
      {children}
      <Icon name="east" sx={{ fontSize: 16 }} />
    </Box>
  )
}

// ---------- Topo das páginas internas ----------
export function PageHero({
  trilha,
  eyebrow,
  titulo,
  texto,
  acoes,
  children,
}: {
  trilha: { rotulo: string; href?: string }[]
  eyebrow?: ReactNode
  titulo: ReactNode
  texto?: ReactNode
  icone?: IconName
  acoes?: ReactNode
  children?: ReactNode
}) {
  return (
    <Box component="section" sx={{ bgcolor: cores.grafite, color: cores.marfim, pt: { xs: 15, md: 20 }, pb: { xs: 9, md: 12 } }}>
      <Container maxWidth="lg" sx={{ px: { xs: 2.5, md: 4 } }}>
        <Breadcrumbs
          aria-label="Você está em"
          separator={<Box component="span" sx={{ mx: 0.5 }}>/</Box>}
          sx={{ fontSize: '0.7rem', fontWeight: 700, letterSpacing: '0.14em', textTransform: 'uppercase', color: alpha(cores.marfim, 0.5) }}
        >
          {trilha.map((t, i) =>
            t.href ? (
              <ButtonBase key={i} href={t.href} sx={{ fontSize: 'inherit', fontWeight: 'inherit', letterSpacing: 'inherit' }}>
                {t.rotulo}
              </ButtonBase>
            ) : (
              <Typography key={i} sx={{ fontSize: 'inherit', fontWeight: 'inherit', letterSpacing: 'inherit', color: alpha(cores.marfim, 0.85) }} aria-current="page">
                {t.rotulo}
              </Typography>
            )
          )}
        </Breadcrumbs>
        <Box sx={{ mt: { xs: 5, md: 7 }, pt: { xs: 5, md: 7 }, borderTop: `1px solid ${cores.linhaClara}`, display: 'grid', gap: { xs: 3, md: 6 }, gridTemplateColumns: { md: '1.3fr 1fr' }, alignItems: 'end' }}>
          <Box>
            {eyebrow && <Eyebrow claro>{eyebrow}</Eyebrow>}
            <Typography variant="h1" sx={{ mt: 2.5, color: cores.marfim }}>
              {titulo}
            </Typography>
          </Box>
          {(texto || acoes) && (
            <Box>
              {texto && <Typography sx={{ fontSize: { xs: '1rem', md: '1.06rem' }, color: alpha(cores.marfim, 0.72) }}>{texto}</Typography>}
              {acoes && <Box sx={{ mt: 4, display: 'flex', flexWrap: 'wrap', gap: 1.5, alignItems: 'center' }}>{acoes}</Box>}
            </Box>
          )}
        </Box>
        {children}
      </Container>
    </Box>
  )
}

// ---------- Perguntas frequentes ----------
export function Faq({ itens, colunas = 1 }: { itens: { pergunta: string; resposta: string }[]; colunas?: 1 | 2 }) {
  const render = (lista: typeof itens) => (
    <Box sx={{ borderTop: `1px solid ${cores.linha}`, alignSelf: 'start' }}>
      {lista.map((f, i) => (
        <Reveal key={f.pergunta} delay={i}>
          <Accordion>
            <AccordionSummary
              expandIcon={<Icon name="add" sx={{ fontSize: 22, color: cores.bronzeEscuro }} />}
              sx={{ '& .MuiAccordionSummary-expandIconWrapper.Mui-expanded': { transform: 'rotate(45deg)' } }}
            >
              <Typography component="h3" sx={{ fontFamily: fontes.titulo, fontSize: { xs: '1.2rem', md: '1.32rem' }, lineHeight: 1.3, pr: 2 }}>
                {f.pergunta}
              </Typography>
            </AccordionSummary>
            <AccordionDetails>
              <Typography sx={{ color: 'text.secondary', fontSize: '0.96rem', maxWidth: 680 }}>{f.resposta}</Typography>
            </AccordionDetails>
          </Accordion>
        </Reveal>
      ))}
    </Box>
  )
  if (colunas === 1) return render(itens)
  const meio = Math.ceil(itens.length / 2)
  return (
    <Box sx={{ display: 'grid', columnGap: 6, gridTemplateColumns: { md: '1fr 1fr' } }}>
      {render(itens.slice(0, meio))}
      <Box sx={{ '& > div': { borderTop: { xs: 0, md: `1px solid ${cores.linha}` } } }}>{render(itens.slice(meio))}</Box>
    </Box>
  )
}

// ---------- Passo a passo ----------
export const PASSOS = [
  { titulo: 'Conte a sua história', texto: 'Fale com a equipe pelo WhatsApp e explique a sua situação, sem formulários.' },
  { titulo: 'Análise do histórico', texto: 'Estudamos contribuições, documentos e as regras aplicáveis ao seu caso.' },
  { titulo: 'Explicamos os caminhos', texto: 'Com clareza, apresentamos as possibilidades, os riscos e os próximos passos.' },
  { titulo: 'Você decide', texto: 'Com todas as informações, você escolhe como seguir, sem pressão.' },
]

export function Passos({ claro }: { claro?: boolean }) {
  return (
    <Box component="ol" sx={{ listStyle: 'none', p: 0, m: 0, display: 'grid', gap: { xs: 0, md: 4 }, gridTemplateColumns: { md: 'repeat(4, minmax(0, 1fr))' } }}>
      {PASSOS.map((p, i) => (
        <Box component="li" key={p.titulo} sx={{ pt: 3, pb: { xs: 4, md: 0 }, borderTop: `1px solid ${claro ? cores.linhaClara : cores.linha}` }}>
          <Reveal delay={i}>
            <Typography sx={{ fontFamily: fontes.titulo, fontSize: '2.6rem', lineHeight: 1, color: claro ? cores.bronzeClaro : cores.bronzeEscuro }}>
              {String(i + 1).padStart(2, '0')}
            </Typography>
            <Typography variant="h4" component="p" sx={{ mt: 2.5, color: claro ? cores.marfim : 'text.primary' }}>
              {p.titulo}
            </Typography>
            <Typography sx={{ mt: 1, fontSize: '0.93rem', color: claro ? alpha(cores.marfim, 0.65) : 'text.secondary' }}>{p.texto}</Typography>
          </Reveal>
        </Box>
      ))}
    </Box>
  )
}

// ---------- Card de área de atuação ----------
export function AreaCard({ area, escuro, delay = 0, numero }: { area: Area; escuro?: boolean; delay?: number; grande?: boolean; numero?: number }) {
  return (
    <Reveal delay={delay} sx={{ height: '100%' }}>
      <ButtonBase
        href={caminhoArea(area)}
        sx={{
          height: '100%',
          width: '100%',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'flex-start',
          textAlign: 'left',
          pt: 3.5,
          pb: 4,
          borderTop: `1px solid ${escuro ? cores.linhaClara : cores.linha}`,
        }}
      >
        <Box sx={{ display: 'flex', width: '100%', alignItems: 'center', justifyContent: 'space-between' }}>
          <IconeTonal name={area.icone} tamanho={46} escuro={escuro} />
          {numero !== undefined && (
            <Typography sx={{ fontSize: '0.72rem', fontWeight: 700, letterSpacing: '0.16em', color: escuro ? alpha(cores.marfim, 0.4) : alpha(cores.tinta, 0.35) }}>
              {String(numero).padStart(2, '0')}
            </Typography>
          )}
        </Box>
        <Typography variant="h3" component="h3" sx={{ mt: 3, color: escuro ? cores.marfim : 'text.primary' }}>
          {area.tituloCurto}
        </Typography>
        <Typography sx={{ mt: 1.25, mb: 3, fontSize: '0.93rem', lineHeight: 1.65, color: escuro ? alpha(cores.marfim, 0.62) : 'text.secondary' }}>{area.resumo}</Typography>
        <Box sx={{ mt: 'auto' }}>
          <LinkSeta claro={escuro}>Saiba mais</LinkSeta>
        </Box>
      </ButtonBase>
    </Reveal>
  )
}

// ---------- Card de artigo ----------
export function ArtigoCard({ artigo, delay = 0, destaque }: { artigo: Artigo; delay?: number; destaque?: boolean }) {
  return (
    <Reveal delay={delay} sx={{ height: '100%' }}>
      <ButtonBase
        href={`/artigos/${artigo.slug}`}
        sx={{
          height: '100%',
          width: '100%',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'flex-start',
          textAlign: 'left',
          ...(destaque
            ? { p: { xs: 4, md: 6 }, bgcolor: cores.grafite, color: cores.marfim }
            : { pt: 3.5, pb: 4, borderTop: `1px solid ${cores.linha}`, color: 'text.primary' }),
        }}
      >
        <Typography variant="eyebrow" component="p" sx={{ color: destaque ? cores.bronzeClaro : cores.bronzeEscuro }}>
          {artigo.tag}
          <Box component="time" dateTime={artigo.data} sx={{ ml: 2, color: destaque ? alpha(cores.marfim, 0.5) : 'text.secondary', letterSpacing: '0.1em' }}>
            {artigo.dataTexto}
          </Box>
        </Typography>
        <Typography variant="h3" component="h3" sx={{ mt: 2.5, mb: 3, color: 'inherit', fontSize: destaque ? { xs: '1.8rem', md: '2.4rem' } : undefined, maxWidth: destaque ? 820 : undefined }}>
          {artigo.titulo}
        </Typography>
        {destaque && <Typography sx={{ mb: 4, maxWidth: 680, color: alpha(cores.marfim, 0.7) }}>{artigo.resumo}</Typography>}
        <Box sx={{ mt: 'auto' }}>
          <LinkSeta claro={destaque}>Ler artigo</LinkSeta>
        </Box>
      </ButtonBase>
    </Reveal>
  )
}

// ---------- Chamada final com foto ----------
export function CtaFinal({
  id,
  eyebrow = 'Fale com o escritório',
  titulo = 'Conte o que aconteceu. A análise é com a gente.',
  texto = 'Cada caso é único. Fale com a equipe pelo WhatsApp, explique a sua situação e entenda quais caminhos podem existir para você.',
  mensagem,
  origem,
}: {
  id?: string
  eyebrow?: string
  titulo?: ReactNode
  texto?: ReactNode
  mensagem?: string
  origem: string
}) {
  return (
    <Box component="section" id={id} sx={{ position: 'relative', overflow: 'hidden', bgcolor: cores.grafite, color: cores.marfim, borderTop: `1px solid ${cores.linhaClara}` }}>
      <Container maxWidth="lg" sx={{ px: { xs: 2.5, md: 4 }, display: 'grid', gridTemplateColumns: { lg: '1.3fr 1fr' }, alignItems: 'end', gap: 4 }}>
        <Box sx={{ pt: { xs: 10, md: 14 }, pb: { xs: 2, lg: 14 } }}>
          <Reveal>
            <Eyebrow claro>{eyebrow}</Eyebrow>
            <Typography variant="h2" sx={{ mt: 2.5, color: cores.marfim, maxWidth: 620 }}>
              {titulo}
            </Typography>
            <Typography sx={{ mt: 3, maxWidth: 540, color: alpha(cores.marfim, 0.7) }}>{texto}</Typography>
            <Box sx={{ mt: 5, display: 'flex', flexWrap: 'wrap', gap: 3, alignItems: 'center' }}>
              <WhatsButton origem={origem} mensagem={mensagem} size="large">
                Conversar com a equipe
              </WhatsButton>
              <Typography sx={{ fontSize: '0.78rem', color: alpha(cores.marfim, 0.5), display: 'flex', alignItems: 'center', gap: 1 }}>
                <Icon name="lock" sx={{ fontSize: 16 }} /> Sigilo profissional
              </Typography>
            </Box>
          </Reveal>
        </Box>
        <Box
          component="img"
          src="/images/silvio-cta.webp"
          alt="Silvio Santana sentado à mesa"
          width={1066}
          height={1392}
          loading="lazy"
          sx={{
            display: 'block',
            // Computador: à direita, ocupando toda a altura da seção, colada no topo.
            // Celular e tablet: abaixo do texto, centralizada, encostada no fim da seção.
            width: '100%',
            maxWidth: { xs: 340, lg: 400 },
            height: { xs: 'auto', lg: '100%' },
            alignSelf: { xs: 'end', lg: 'stretch' },
            objectFit: 'cover',
            objectPosition: 'center top',
            justifySelf: { xs: 'center', lg: 'end' },
            // Degradê que funde a foto com o fundo. No celular e tablet também suaviza o topo
            // e o fim da foto fica mais suave, para não aparecer a borda reta da imagem.
            maskImage: {
              // Celular/tablet: degradê redondo, como a foto do topo da página inicial, mas mais aberto
              // para não cobrir o Silvio (o rosto e o tronco ficam 100% visíveis)
              // As laterais também somem por completo (terceira camada, da esquerda para a direita)
              xs: 'radial-gradient(ellipse 54% 64% at 50% 46%, #000 56%, rgb(0 0 0 / .6) 76%, transparent 97%), linear-gradient(to bottom, transparent 0%, #000 9%, #000 82%, transparent 100%), linear-gradient(to right, transparent 0%, #000 16%, #000 84%, transparent 100%)',
              lg: 'linear-gradient(to bottom, #000 70%, transparent), linear-gradient(to right, transparent, #000 20%, #000 80%, transparent)',
            },
            maskComposite: 'intersect',
            WebkitMaskComposite: 'source-in',
          }}
        />
      </Container>
    </Box>
  )
}

// ---------- Faixa escura com imagem de fundo (estátua da Justiça, como na landing page) ----------
// Foto em alta resolução (quadro do vídeo original): 1600 px no celular e notebook, 2560 px em telas grandes e retina
export function FaixaFundo({ children, id }: { children: ReactNode; id?: string }) {
  return (
    <Box component="section" id={id} sx={{ position: 'relative', isolation: 'isolate', overflow: 'hidden', bgcolor: cores.tinta, color: cores.marfim }}>
      <Box
        component="img"
        src="/images/fundo-justica-1600.webp"
        srcSet="/images/fundo-justica-1600.webp 1600w, /images/fundo-justica-2560.webp 2560w"
        sizes="100vw"
        alt=""
        aria-hidden
        loading="lazy"
        sx={{ position: 'absolute', inset: 0, zIndex: -2, width: '100%', height: '100%', objectFit: 'cover', objectPosition: '40% center', filter: 'grayscale(.35)' }}
      />
      <Box
        sx={{
          position: 'absolute',
          inset: 0,
          zIndex: -1,
          background: `linear-gradient(90deg, ${alpha(cores.tinta, 0.9)} 0%, ${alpha(cores.tinta, 0.78)} 55%, ${alpha(cores.tinta, 0.7)} 100%)`,
        }}
      />
      <Container maxWidth="lg" sx={{ px: { xs: 2.5, md: 4 }, py: { xs: 9, md: 14 } }}>
        {children}
      </Container>
    </Box>
  )
}

// Citação centralizada entre linhas bronze (usada dentro da FaixaFundo)
export function Citacao({ children, autor }: { children: ReactNode; autor?: string }) {
  return (
    <Reveal sx={{ mx: 'auto', maxWidth: 860, py: { xs: 5, md: 7 }, borderBlock: `1px solid ${alpha(cores.bronze, 0.4)}`, textAlign: 'center' }}>
      <Box aria-hidden sx={{ fontFamily: fontes.titulo, fontSize: { xs: '4.5rem', md: '5.5rem' }, lineHeight: 1, height: { xs: '2.6rem', md: '3.2rem' }, color: cores.bronzeClaro }}>&ldquo;</Box>
      <Typography component="blockquote" sx={{ m: 0, mt: 1, fontFamily: fontes.titulo, fontStyle: 'italic', fontSize: { xs: '1.5rem', md: '2.1rem' }, lineHeight: 1.3 }}>
        {children}
      </Typography>
      {autor && (
        <Typography variant="eyebrow" component="p" sx={{ mt: 3, color: cores.bronzeClaro }}>
          {autor}
        </Typography>
      )}
    </Reveal>
  )
}

// ---------- Autor (artigos) ----------
export function CaixaAutor() {
  return (
    <Box sx={{ display: 'flex', gap: 2.5, alignItems: 'center', py: 3, borderTop: `1px solid ${cores.linha}`, borderBottom: `1px solid ${cores.linha}` }}>
      <Box component="img" src="/images/silvio-sobre.webp" alt="" width={64} height={64} loading="lazy" sx={{ width: 64, height: 64, objectFit: 'cover', objectPosition: 'top', borderRadius: '50%' }} />
      <Box>
        <Typography sx={{ fontFamily: fontes.titulo, fontSize: '1.35rem', lineHeight: 1.2 }}>Silvio Santana</Typography>
        <Typography sx={{ fontSize: '0.84rem', color: 'text.secondary' }}>Advogado · {OAB} · Direito Previdenciário e Servidor Público</Typography>
      </Box>
    </Box>
  )
}

// Reexporta para as páginas
export { Secao, SectionHeading, Reveal, IconeTonal }
