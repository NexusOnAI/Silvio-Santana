// Na Mídia (/na-midia): entrevistas em rádio e TV, podcasts e publicações em jornais, revistas e portais.
// O conteúdo vem de src/content/midia.ts.

import { useEffect, useState } from 'react'
import Box from '@mui/material/Box'
import Button from '@mui/material/Button'
import ButtonBase from '@mui/material/ButtonBase'
import Dialog from '@mui/material/Dialog'
import IconButton from '@mui/material/IconButton'
import Typography from '@mui/material/Typography'
import { alpha } from '@mui/material/styles'
import { Icon } from '../components/Icon'
import { CtaFinal, PageHero } from '../components/blocos'
import { Eyebrow, Reveal, Secao, SectionHeading } from '../components/ui'
import { dataPorExtenso, galeria, idYoutube, participacoesOrdenadas, TIPOS_MIDIA, type Participacao, type TipoMidia } from '../content/midia'
import { cores, easeOut, fontes } from '../theme'
import { SITE_URL } from '../config'
import { useSeo, ldTrilha, ids, ROBOTS_OCULTO } from '../lib/seo'

export function NaMidia() {
  const lista = participacoesOrdenadas()
  const tipos = (Object.keys(TIPOS_MIDIA) as TipoMidia[]).filter((t) => lista.some((p) => p.tipo === t))
  const [filtro, setFiltro] = useState<TipoMidia | null>(null)
  const visiveis = filtro ? lista.filter((p) => p.tipo === filtro) : lista

  useSeo({
    titulo: 'Na Mídia | Silvio Santana · Advogado Previdenciário',
    descricao: 'Entrevistas, participações em podcasts e publicações do advogado Silvio Santana sobre Direito Previdenciário, INSS e servidor público.',
    caminho: '/na-midia',
    // Fica fora do Google enquanto não houver participações nem fotos (página vazia prejudica o site)
    robots: lista.length || galeria.length ? undefined : ROBOTS_OCULTO,
    jsonLd: [
      {
        '@context': 'https://schema.org',
        '@type': 'CollectionPage',
        url: `${SITE_URL}/na-midia`,
        name: 'Silvio Santana na mídia',
        inLanguage: 'pt-BR',
        isPartOf: { '@id': ids.site },
        about: { '@id': ids.silvio },
      },
      ldTrilha([
        { nome: 'Início', caminho: '/' },
        { nome: 'Na Mídia', caminho: '/na-midia' },
      ]),
    ],
  })

  return (
    <>
      <PageHero
        trilha={[{ rotulo: 'Início', href: '/' }, { rotulo: 'Na Mídia' }]}
        eyebrow="Na Mídia"
        titulo="Participações em rádio, televisão, podcasts e imprensa"
        texto="Entrevistas e publicações em que o Dr. Silvio Santana explica temas de Direito Previdenciário de forma clara, para quem precisa entender os seus direitos."
      />

      {(lista.length > 0 || galeria.length === 0) && (
      <Secao fundo="marfim">
        {lista.length === 0 ? (
          <Reveal sx={{ maxWidth: 640, mx: 'auto', textAlign: 'center', py: { md: 4 } }}>
            <Box sx={{ display: 'flex', justifyContent: 'center', gap: 2, color: cores.bronzeEscuro }}>
              {Object.values(TIPOS_MIDIA).map((t) => (
                <Icon key={t.icone} name={t.icone} sx={{ fontSize: 28 }} />
              ))}
            </Box>
            <Typography variant="h3" component="h2" sx={{ mt: 3 }}>
              Em breve, as participações do Dr. Silvio na mídia
            </Typography>
            <Typography sx={{ mt: 2, color: 'text.secondary' }}>Enquanto isso, veja os artigos publicados no blog.</Typography>
            <Button href="/artigos" variant="tonal" endIcon={<Icon name="east" />} sx={{ mt: 4 }}>
              Ir para o blog
            </Button>
          </Reveal>
        ) : (
          <>
            {galeria.length > 0 && (
              <Box sx={{ mb: { xs: 5, md: 7 } }}>
                <SectionHeading eyebrow="Participações" title="Entrevistas e lives" />
              </Box>
            )}
            {tipos.length > 1 && (
              <Box role="group" aria-label="Filtrar por tipo" sx={{ display: 'inline-flex', flexWrap: 'wrap', gap: 0.5, p: 0.5, mb: { xs: 5, md: 7 }, borderRadius: { xs: '16px', sm: '999px' }, bgcolor: '#fff', border: `1px solid ${cores.linha}` }}>
                {[null, ...tipos].map((t) => (
                  <ButtonBase
                    key={t ?? 'todos'}
                    aria-pressed={filtro === t}
                    onClick={() => setFiltro(t)}
                    className={filtro === t ? 'ativo' : undefined}
                    sx={{
                      gap: 0.75,
                      height: 38,
                      px: 2,
                      borderRadius: '999px',
                      fontSize: '0.86rem',
                      fontWeight: 600,
                      color: alpha(cores.tinta, 0.72),
                      transition: `background-color .3s ${easeOut}, color .3s ${easeOut}`,
                      '&:hover, &.ativo': { bgcolor: cores.bronzeClaro, color: cores.tinta },
                    }}
                  >
                    {t && <Icon name={TIPOS_MIDIA[t].icone} sx={{ fontSize: 18 }} />}
                    {t ? TIPOS_MIDIA[t].rotulo : 'Todos'}
                  </ButtonBase>
                ))}
              </Box>
            )}
            <Box sx={{ display: 'grid', gap: { xs: 5, md: 4 }, rowGap: { md: 7 }, gridTemplateColumns: { sm: '1fr 1fr', lg: 'repeat(3, 1fr)' } }}>
              {visiveis.map((p, i) => (
                <CardMidia key={`${p.data}-${p.titulo}`} item={p} delay={i % 3} destaque={p.vertical || visiveis.length === 1} />
              ))}
            </Box>
          </>
        )}
      </Secao>
      )}

      {galeria.length > 0 && <Galeria fundo={lista.length > 0 ? 'branco' : 'marfim'} />}

      <CtaFinal origem="na-midia-final" titulo="Ficou com alguma dúvida sobre o seu caso?" />
    </>
  )
}

// destaque: ocupa a linha inteira, com o vídeo de um lado e o texto do outro (vídeos em pé ou participação única)
function CardMidia({ item, delay, destaque }: { item: Participacao; delay: number; destaque?: boolean }) {
  const tipo = TIPOS_MIDIA[item.tipo]
  if (destaque)
    return (
      <Reveal
        delay={delay}
        sx={{
          gridColumn: '1 / -1',
          display: 'grid',
          gap: { xs: 4, md: 8 },
          gridTemplateColumns: { md: item.vertical ? 'minmax(280px, 380px) 1fr' : '1.3fr 1fr' },
          alignItems: 'center',
        }}
      >
        {/* Vídeo com a moldura de linha bronze deslocada, a mesma das fotos do site */}
        <Box sx={{ position: 'relative', width: '100%', maxWidth: item.vertical ? 380 : 'none', mx: { xs: 'auto', md: 0 }, pr: { xs: 2, md: 3 }, pb: { xs: 2, md: 3 } }}>
          <Box aria-hidden sx={{ position: 'absolute', top: { xs: 16, md: 24 }, left: { xs: 16, md: 24 }, right: 0, bottom: 0, border: `1px solid ${cores.bronze}` }} />
          <Box sx={{ position: 'relative' }}>
            <Midia item={item} />
          </Box>
        </Box>
        <Box>
          <Typography variant="eyebrow" component="p" sx={{ display: 'flex', alignItems: 'center', gap: 1, color: cores.bronzeEscuro }}>
            <Icon name={tipo.icone} sx={{ fontSize: 16 }} />
            {tipo.rotulo} · {item.veiculo}
          </Typography>
          <Typography variant="h2" component="h2" sx={{ mt: 2.5 }}>
            {item.titulo}
          </Typography>
          <Box component="time" dateTime={item.data} sx={{ display: 'block', mt: 1.5, fontSize: '0.86rem', color: 'text.secondary' }}>
            {dataPorExtenso(item.data)}
          </Box>
          {item.resumo && <Typography sx={{ mt: 2.5, maxWidth: 520, color: 'text.secondary' }}>{item.resumo}</Typography>}
          {item.link && (
            <ButtonBase
              href={item.link}
              target="_blank"
              rel="noopener"
              sx={{ mt: 3, gap: 1, fontSize: '0.7rem', fontWeight: 700, letterSpacing: '0.16em', textTransform: 'uppercase', color: cores.bronzeEscuro }}
            >
              Ver no site original
              <Icon name="arrow_outward" sx={{ fontSize: 16 }} />
            </ButtonBase>
          )}
        </Box>
      </Reveal>
    )
  return (
    <Reveal delay={delay} sx={{ display: 'flex', flexDirection: 'column' }}>
      <Midia item={item} />
      <Typography variant="eyebrow" component="p" sx={{ mt: 2.5, display: 'flex', alignItems: 'center', gap: 1, color: cores.bronzeEscuro }}>
        <Icon name={tipo.icone} sx={{ fontSize: 16 }} />
        {tipo.rotulo} · {item.veiculo}
      </Typography>
      <Typography variant="h3" component="h2" sx={{ mt: 1.5, fontSize: { xs: '1.4rem', md: '1.55rem' } }}>
        {item.titulo}
      </Typography>
      <Box component="time" dateTime={item.data} sx={{ mt: 1, fontSize: '0.82rem', color: 'text.secondary' }}>
        {dataPorExtenso(item.data)}
      </Box>
      {item.resumo && <Typography sx={{ mt: 1.5, fontSize: '0.93rem', color: 'text.secondary' }}>{item.resumo}</Typography>}
      {item.link && (
        <ButtonBase
          href={item.link}
          target="_blank"
          rel="noopener"
          sx={{ mt: 2.5, alignSelf: 'flex-start', gap: 1, fontSize: '0.7rem', fontWeight: 700, letterSpacing: '0.16em', textTransform: 'uppercase', color: cores.bronzeEscuro }}
        >
          {item.tipo === 'imprensa' ? 'Ler a matéria original' : 'Ver no site original'}
          <Icon name="arrow_outward" sx={{ fontSize: 16 }} />
        </ButtonBase>
      )}
    </Reveal>
  )
}

// Vídeo do YouTube (carrega só ao clicar), imagem ou, sem nenhum dos dois, um bloco com o ícone do tipo
function Midia({ item }: { item: Participacao }) {
  const [tocando, setTocando] = useState(false)
  const id = item.video ? idYoutube(item.video) : null
  const caixa = { position: 'relative', width: '100%', aspectRatio: item.vertical ? '9 / 16' : '16 / 9', overflow: 'hidden', bgcolor: cores.grafite } as const

  // Vídeo hospedado no site: só baixa quando a pessoa dá play. Sem botão de download nem menu do botão direito
  // (isso dificulta, mas não impede totalmente, que alguém salve o vídeo).
  if (item.arquivo)
    return (
      <Box sx={caixa}>
        <Box
          component="video"
          poster={item.imagem}
          controls
          preload="none"
          playsInline
          controlsList="nodownload noremoteplayback"
          disablePictureInPicture
          onContextMenu={(e: React.MouseEvent) => e.preventDefault()}
          aria-label={item.titulo}
          sx={{ position: 'absolute', inset: 0, width: '100%', height: '100%', objectFit: 'contain', bgcolor: cores.tinta }}
        >
          {item.arquivoAv1 && <source src={item.arquivoAv1} type='video/mp4; codecs="av01.0.04M.08, opus"' />}
          <source src={item.arquivo} type="video/mp4" />
        </Box>
      </Box>
    )

  if (id && tocando)
    return (
      <Box sx={caixa}>
        <Box
          component="iframe"
          src={`https://www.youtube-nocookie.com/embed/${id}?autoplay=1&rel=0`}
          title={item.titulo}
          allow="autoplay; encrypted-media; picture-in-picture; fullscreen"
          allowFullScreen
          sx={{ position: 'absolute', inset: 0, width: '100%', height: '100%', border: 0 }}
        />
      </Box>
    )

  const capa = item.imagem ?? (id ? `https://i.ytimg.com/vi/${id}/hqdefault.jpg` : null)
  const conteudo = (
    <>
      {capa ? (
        <Box component="img" src={capa} alt="" loading="lazy" sx={{ position: 'absolute', inset: 0, width: '100%', height: '100%', objectFit: 'cover' }} />
      ) : (
        <Box sx={{ position: 'absolute', inset: 0, display: 'grid', placeItems: 'center', color: cores.bronzeClaro }}>
          <Box sx={{ textAlign: 'center' }}>
            <Icon name={TIPOS_MIDIA[item.tipo].icone} sx={{ fontSize: 44 }} />
            <Typography sx={{ mt: 1, fontFamily: fontes.titulo, fontSize: '1.3rem', color: cores.marfim }}>{item.veiculo}</Typography>
          </Box>
        </Box>
      )}
      {id && (
        <Box sx={{ position: 'absolute', inset: 0, display: 'grid', placeItems: 'center', bgcolor: alpha(cores.tinta, 0.25) }}>
          <Box sx={{ display: 'grid', placeItems: 'center', width: 64, height: 64, borderRadius: '50%', bgcolor: cores.dourado, color: '#fff' }}>
            <Icon name="play_arrow" sx={{ fontSize: 34 }} />
          </Box>
        </Box>
      )}
    </>
  )

  return id ? (
    <ButtonBase aria-label={`Assistir: ${item.titulo}`} onClick={() => setTocando(true)} sx={caixa}>
      {conteudo}
    </ButtonBase>
  ) : (
    <Box sx={caixa}>{conteudo}</Box>
  )
}

// ---------------- Galeria de fotos: grade em colunas (respeita a proporção de cada foto) + ampliação ----------------
function Galeria({ fundo }: { fundo: 'branco' | 'marfim' }) {
  const [aberta, setAberta] = useState<number | null>(null)
  const atual = aberta === null ? null : galeria[aberta]
  const ir = (passo: number) => setAberta((i) => (i === null ? null : (i + passo + galeria.length) % galeria.length))

  // Setas do teclado trocam a foto ampliada
  useEffect(() => {
    if (aberta === null) return
    const tecla = (e: KeyboardEvent) => {
      if (e.key === 'ArrowRight') ir(1)
      if (e.key === 'ArrowLeft') ir(-1)
    }
    window.addEventListener('keydown', tecla)
    return () => window.removeEventListener('keydown', tecla)
  }, [aberta])

  const seta = { position: 'absolute', top: '50%', translate: '0 -50%', color: cores.marfim, bgcolor: alpha(cores.tinta, 0.55), '&:hover': { bgcolor: alpha(cores.tinta, 0.8) } } as const

  return (
    <Secao fundo={fundo}>
      <Box sx={{ display: 'grid', gap: { xs: 3, md: 8 }, gridTemplateColumns: { md: '1fr 1fr' }, alignItems: 'end' }}>
        <SectionHeading eyebrow="Bastidores" title="Entrevistas em rádio e televisão" />
        <Reveal>
          <Typography sx={{ color: 'text.secondary', maxWidth: 480 }}>
            Registros das participações do Dr. Silvio Santana em veículos de comunicação, falando sobre Direito Previdenciário e os direitos dos segurados.
          </Typography>
        </Reveal>
      </Box>
      <Box sx={{ mt: { xs: 5, md: 8 }, columnCount: { xs: 1, sm: 2, lg: 3 }, columnGap: { xs: 2, md: 2.5 } }}>
        {galeria.map((f, i) => (
          <Reveal key={f.foto} delay={i % 3} sx={{ breakInside: 'avoid', mb: { xs: 2, md: 2.5 } }}>
            <ButtonBase
              aria-label={`Ampliar foto: ${f.legenda}`}
              onClick={() => setAberta(i)}
              sx={{ position: 'relative', display: 'block', width: '100%', overflow: 'hidden', bgcolor: cores.grafite, '&:hover img': { transform: 'scale(1.03)' }, '&:hover .legenda': { opacity: 1 } }}
            >
              <Box
                component="img"
                src={`/images/midia/${f.foto}-800.webp`}
                srcSet={`/images/midia/${f.foto}-800.webp 800w, /images/midia/${f.foto}.webp ${f.largura}w`}
                sizes="(min-width: 1200px) 380px, (min-width: 600px) 50vw, 100vw"
                width={f.largura}
                height={f.altura}
                alt={f.legenda}
                loading="lazy"
                sx={{ display: 'block', width: '100%', height: 'auto', transition: 'transform .6s' }}
              />
              <Box
                className="legenda"
                sx={{
                  position: 'absolute',
                  insetInline: 0,
                  bottom: 0,
                  p: 2,
                  pt: 5,
                  textAlign: 'left',
                  background: `linear-gradient(transparent, ${alpha(cores.tinta, 0.75)})`,
                  color: cores.marfim,
                  opacity: { xs: 1, md: 0 },
                  transition: 'opacity .3s',
                }}
              >
                <Typography variant="eyebrow" component="span" sx={{ color: cores.bronzeClaro }}>
                  {f.veiculo}
                </Typography>
              </Box>
            </ButtonBase>
          </Reveal>
        ))}
      </Box>

      <Dialog
        open={atual !== null}
        onClose={() => setAberta(null)}
        maxWidth={false}
        slotProps={{ paper: { sx: { m: { xs: 1, md: 4 }, bgcolor: cores.tinta, borderRadius: 0, maxWidth: 'min(1400px, 100%)' } } }}
      >
        {atual && (
          <Box sx={{ position: 'relative' }}>
            <Box
              component="img"
              src={`/images/midia/${atual.foto}.webp`}
              alt={atual.legenda}
              sx={{ display: 'block', maxWidth: '100%', maxHeight: 'calc(100vh - 140px)', width: 'auto', height: 'auto', mx: 'auto' }}
            />
            <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 2, px: 2.5, py: 1.75, color: cores.marfim }}>
              <Box>
                <Eyebrow claro>{atual.veiculo}</Eyebrow>
                <Typography sx={{ mt: 0.5, fontSize: '0.9rem', color: alpha(cores.marfim, 0.75) }}>{atual.legenda}</Typography>
              </Box>
              <Typography sx={{ fontSize: '0.85rem', color: alpha(cores.marfim, 0.6), whiteSpace: 'nowrap' }}>
                {aberta! + 1} / {galeria.length}
              </Typography>
            </Box>
            <IconButton aria-label="Foto anterior" onClick={() => ir(-1)} sx={{ ...seta, left: 12 }}>
              <Icon name="arrow_back" />
            </IconButton>
            <IconButton aria-label="Próxima foto" onClick={() => ir(1)} sx={{ ...seta, right: 12 }}>
              <Icon name="arrow_forward" />
            </IconButton>
            <IconButton aria-label="Fechar" onClick={() => setAberta(null)} sx={{ position: 'absolute', top: 12, right: 12, color: cores.marfim, bgcolor: alpha(cores.tinta, 0.55), '&:hover': { bgcolor: alpha(cores.tinta, 0.8) } }}>
              <Icon name="close" />
            </IconButton>
          </Box>
        )}
      </Dialog>
    </Secao>
  )
}
