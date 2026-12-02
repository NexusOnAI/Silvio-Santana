// Na Mídia (/na-midia): entrevistas em rádio e TV, podcasts e publicações em jornais, revistas e portais.
// O conteúdo vem de src/content/midia.ts.

import { useState } from 'react'
import Box from '@mui/material/Box'
import Button from '@mui/material/Button'
import ButtonBase from '@mui/material/ButtonBase'
import Typography from '@mui/material/Typography'
import { alpha } from '@mui/material/styles'
import { Icon } from '../components/Icon'
import { CtaFinal, PageHero } from '../components/blocos'
import { Reveal, Secao } from '../components/ui'
import { dataPorExtenso, idYoutube, participacoesOrdenadas, TIPOS_MIDIA, type Participacao, type TipoMidia } from '../content/midia'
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
    // Fica fora do Google enquanto não houver participações (página vazia prejudica o site)
    robots: lista.length ? undefined : ROBOTS_OCULTO,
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
                <CardMidia key={`${p.data}-${p.titulo}`} item={p} delay={i % 3} />
              ))}
            </Box>
          </>
        )}
      </Secao>

      <CtaFinal origem="na-midia-final" titulo="Ficou com alguma dúvida sobre o seu caso?" />
    </>
  )
}

function CardMidia({ item, delay }: { item: Participacao; delay: number }) {
  const tipo = TIPOS_MIDIA[item.tipo]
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
  const caixa = { position: 'relative', width: '100%', aspectRatio: '16 / 9', overflow: 'hidden', bgcolor: cores.grafite } as const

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
