// Modelo das páginas de área de atuação (/areas/<slug>). O conteúdo vem de src/content/areas.ts.

import { useParams } from 'react-router'
import Box from '@mui/material/Box'
import Button from '@mui/material/Button'
import Typography from '@mui/material/Typography'
import { alpha } from '@mui/material/styles'
import { Icon } from '../components/Icon'
import { IconeTonal, ListaCheck, Reveal, Secao, SectionHeading, WhatsButton } from '../components/ui'
import { AreaCard, ArtigoCard, CtaFinal, Faq, PageHero } from '../components/blocos'
import { areaPorSlug, areasDoGrupo, caminhoArea, GRUPOS } from '../content/areas'
import { artigos } from '../content/artigos'
import { cores, easeOut, fontes } from '../theme'
import { SITE_URL } from '../config'
import { useSeo, ldFaq, ldTrilha, ids, tituloPagina } from '../lib/seo'
import { NaoEncontrada } from './NaoEncontrada'

export function AreaPage() {
  const { slug = '' } = useParams()
  const area = areaPorSlug(slug)
  if (!area || area.paginaPropria) return <NaoEncontrada />
  return <Conteudo slug={slug} />
}

function Conteudo({ slug }: { slug: string }) {
  const area = areaPorSlug(slug)!
  const grupo = GRUPOS[area.grupo]
  const caminho = caminhoArea(area)
  const relacionadas = areasDoGrupo(area.grupo).filter((a) => a.slug !== area.slug).slice(0, 3)
  const leituras = artigos.filter((a) => a.area === area.slug)

  useSeo({
    titulo: tituloPagina(area.tituloSeo),
    descricao: area.descricaoSeo,
    caminho,
    jsonLd: [
      {
        '@context': 'https://schema.org',
        '@type': 'Service',
        '@id': `${SITE_URL}${caminho}#servico`,
        name: area.titulo,
        serviceType: area.titulo,
        description: area.descricaoSeo,
        provider: { '@id': ids.escritorio },
        areaServed: { '@type': 'Country', name: 'Brasil' },
        url: SITE_URL + caminho,
      },
      ldFaq(area.faq),
      ldTrilha([
        { nome: 'Início', caminho: '/' },
        { nome: grupo.titulo, caminho: '/#areas' },
        { nome: area.tituloCurto, caminho },
      ]),
    ],
  })

  return (
    <>
      <PageHero
        trilha={[{ rotulo: 'Início', href: '/' }, { rotulo: `Áreas · ${grupo.titulo}`, href: '/#areas' }, { rotulo: area.tituloCurto }]}
        eyebrow={grupo.titulo}
        titulo={area.titulo}
        texto={area.chamada}
        icone={area.icone}
        acoes={
          <>
            <WhatsButton origem={`area-${area.slug}-topo`} mensagem={area.mensagem} size="large">
              Analisar meu caso
            </WhatsButton>
            <Button
              href="#como-funciona"
              size="large"
              variant="outlined"
              endIcon={<Icon name="arrow_downward" />}
              sx={{ color: cores.marfim, borderColor: alpha(cores.marfim, 0.35) }}
            >
              Entender como funciona
            </Button>
          </>
        }
      />

      {/* Abertura + para quem é */}
      <Box component="section" sx={{ bgcolor: cores.marfim, position: 'relative' }}>
        <Box sx={{ maxWidth: 1200, mx: 'auto', px: { xs: 2.5, md: 4 }, pt: { xs: 7, md: 11 }, pb: { xs: 8, md: 12 } }}>
          <Box sx={{ display: 'grid', gap: { xs: 5, md: 8 }, gridTemplateColumns: { lg: '1.1fr 0.9fr' }, alignItems: 'start' }}>
            <Reveal>
              <Typography sx={{ fontFamily: fontes.titulo, fontSize: { xs: '1.55rem', md: '2.1rem' }, lineHeight: 1.3, letterSpacing: '-0.01em' }}>
                {area.abertura}
              </Typography>
            </Reveal>
            <Reveal delay={1}>
              <Box sx={{ p: { xs: 3, md: 4 }, borderRadius: 7, bgcolor: '#fff', border: `1px solid ${alpha(cores.tinta, 0.06)}` }}>
                <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5, mb: 3 }}>
                  <IconeTonal name="groups" tamanho={44} />
                  <Typography variant="h4" component="h2">
                    {area.paraQuem.titulo}
                  </Typography>
                </Box>
                <ListaCheck itens={area.paraQuem.itens} />
              </Box>
            </Reveal>
          </Box>
        </Box>
      </Box>

      {/* Como funciona */}
      <Secao id="como-funciona" fundo="branco">
        <SectionHeading eyebrow="Como funciona" title="Os pontos que definem o seu direito" />
        <Box sx={{ mt: { xs: 5, md: 7 }, display: 'grid', gap: 2, gridTemplateColumns: { sm: '1fr 1fr', lg: 'repeat(4, 1fr)' } }}>
          {area.pontos.map((p, i) => (
            <Reveal key={p.titulo} delay={i}>
              <Box
                sx={{
                  height: '100%',
                  p: 3.5,
                  borderRadius: 7,
                  bgcolor: cores.areiaClara,
                  transition: `background-color .4s, transform .5s ${easeOut}`,
                }}
              >
                <IconeTonal name={p.icone} />
                <Typography variant="h4" component="h3" sx={{ mt: 3 }}>
                  {p.titulo}
                </Typography>
                <Typography sx={{ mt: 1, fontSize: '0.93rem', color: 'text.secondary' }}>{p.texto}</Typography>
              </Box>
            </Reveal>
          ))}
        </Box>
        <Typography sx={{ mt: 4, fontSize: '0.82rem', color: 'text.secondary', maxWidth: 760 }}>
          Regras gerais, de caráter informativo. O direito e o valor de cada benefício dependem do histórico, dos documentos e da análise do órgão responsável.
        </Typography>
      </Secao>

      {/* Atuação + documentos */}
      <Secao fundo="escuro">
        <Box sx={{ display: 'grid', gap: { xs: 6, md: 8 }, gridTemplateColumns: { lg: '1.15fr 0.85fr' } }}>
          <Box>
            <SectionHeading claro eyebrow="Como podemos ajudar" title="O que fazemos no seu caso" />
            <Box component="ol" sx={{ listStyle: 'none', p: 0, m: 0, mt: 5, display: 'grid' }}>
              {area.atuacao.map((t, i) => (
                <Reveal key={t} delay={i}>
                  <Box
                    component="li"
                    sx={{
                      display: 'flex',
                      alignItems: 'baseline',
                      gap: 3,
                      py: 2.25,
                      borderBottom: `1px solid ${alpha(cores.marfim, 0.1)}`,
                    }}
                  >
                    <Typography sx={{ fontFamily: fontes.titulo, fontSize: '1.5rem', color: cores.bronzeClaro, minWidth: 32 }}>{String(i + 1).padStart(2, '0')}</Typography>
                    <Typography sx={{ fontSize: { xs: '1.02rem', md: '1.12rem' }, color: alpha(cores.marfim, 0.88) }}>{t}</Typography>
                  </Box>
                </Reveal>
              ))}
            </Box>
          </Box>
          <Reveal delay={1}>
            <Box sx={{ p: { xs: 3, md: 4 }, borderRadius: 7, bgcolor: alpha(cores.marfim, 0.05), border: `1px solid ${alpha(cores.marfim, 0.1)}` }}>
              <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5, mb: 3 }}>
                <IconeTonal name="folder_open" tamanho={44} escuro />
                <Typography variant="h4" component="h2" sx={{ color: cores.marfim }}>
                  Documentos que ajudam
                </Typography>
              </Box>
              <ListaCheck itens={area.documentos} claro />
              <Typography sx={{ mt: 3, fontSize: '0.86rem', color: alpha(cores.marfim, 0.55) }}>
                Não tem todos? Tudo bem. Comece pela conversa e a equipe orienta o que for necessário.
              </Typography>
              <WhatsButton origem={`area-${area.slug}-documentos`} mensagem={area.mensagem} fullWidth sx={{ mt: 3 }}>
                Enviar meu caso
              </WhatsButton>
            </Box>
          </Reveal>
        </Box>
      </Secao>

      {/* Dúvidas */}
      <Secao fundo="branco">
        <Box sx={{ display: 'grid', gap: { xs: 5, md: 8 }, gridTemplateColumns: { md: '0.8fr 1.2fr' } }}>
          <SectionHeading eyebrow="Dúvidas" title="Perguntas frequentes" />
          <Faq itens={area.faq} />
        </Box>
      </Secao>

      {/* Leituras e áreas relacionadas */}
      <Secao fundo="marfim">
        {leituras.length > 0 && (
          <Box sx={{ mb: { xs: 8, md: 11 } }}>
            <SectionHeading eyebrow="Para aprofundar" title="Artigos sobre o tema" />
            <Box sx={{ mt: 5, display: 'grid', gap: 2, gridTemplateColumns: { md: 'repeat(2, 1fr)' } }}>
              {leituras.map((a, i) => (
                <ArtigoCard key={a.slug} artigo={a} delay={i} />
              ))}
            </Box>
          </Box>
        )}
        <SectionHeading eyebrow={`Outras áreas · ${grupo.titulo}`} title="Veja também" />
        <Box sx={{ mt: 5, display: 'grid', gap: 2, gridTemplateColumns: { sm: '1fr 1fr', lg: 'repeat(3, 1fr)' } }}>
          {relacionadas.map((a, i) => (
            <AreaCard key={a.slug} area={a} delay={i} />
          ))}
        </Box>
      </Secao>

      <CtaFinal
        origem={`area-${area.slug}-final`}
        mensagem={area.mensagem}
        eyebrow={area.tituloCurto}
        titulo="Quer saber como isso se aplica ao seu caso?"
      />
    </>
  )
}
