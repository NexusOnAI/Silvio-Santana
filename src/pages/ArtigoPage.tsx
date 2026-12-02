// Página de cada artigo (/artigos/<slug>). O texto vem de src/content/artigos.ts.

import { useParams } from 'react-router'
import Box from '@mui/material/Box'
import Typography from '@mui/material/Typography'
import { alpha } from '@mui/material/styles'
import { ArtigoCard, CaixaAutor, CtaFinal, PageHero } from '../components/blocos'
import { Secao, SectionHeading } from '../components/ui'
import { artigos } from '../content/artigos'
import { areaPorSlug, caminhoArea } from '../content/areas'
import { cores, fontes } from '../theme'
import { SITE_URL } from '../config'
import { useSeo, ldTrilha, ids, tituloPagina } from '../lib/seo'
import { NaoEncontrada } from './NaoEncontrada'
import Button from '@mui/material/Button'
import { Icon } from '../components/Icon'

export function ArtigoPage() {
  const { slug = '' } = useParams()
  const artigo = artigos.find((a) => a.slug === slug)
  if (!artigo) return <NaoEncontrada />
  return <Conteudo slug={slug} />
}

function Conteudo({ slug }: { slug: string }) {
  const a = artigos.find((x) => x.slug === slug)!
  const caminho = `/artigos/${a.slug}`
  const area = a.area ? areaPorSlug(a.area) : undefined
  const outros = artigos.filter((x) => x.slug !== a.slug).slice(0, 3)

  useSeo({
    titulo: tituloPagina(a.tituloSeo ?? a.titulo),
    descricao: a.resumo,
    caminho,
    tipo: 'article',
    publicado: a.data,
    modificado: a.atualizado ?? a.data,
    jsonLd: [
      {
        '@context': 'https://schema.org',
        '@type': 'Article',
        headline: a.titulo,
        description: a.resumo,
        datePublished: a.data,
        dateModified: a.atualizado ?? a.data,
        inLanguage: 'pt-BR',
        articleSection: a.tag,
        wordCount: a.corpo.replace(/<[^>]+>/g, ' ').split(/\s+/).filter(Boolean).length,
        author: { '@type': 'Person', '@id': ids.silvio, name: 'Silvio Santana', jobTitle: 'Advogado', url: `${SITE_URL}/#sobre` },
        publisher: { '@id': ids.escritorio },
        image: `${SITE_URL}/images/og-image.jpg`,
        mainEntityOfPage: SITE_URL + caminho,
        isPartOf: { '@id': ids.site },
      },
      ldTrilha([
        { nome: 'Início', caminho: '/' },
        { nome: 'Blog', caminho: '/artigos' },
        { nome: a.titulo, caminho },
      ]),
    ],
  })

  return (
    <>
      <PageHero
        trilha={[{ rotulo: 'Início', href: '/' }, { rotulo: 'Blog', href: '/artigos' }, { rotulo: a.tag }]}
        eyebrow={`${a.tag} · ${a.dataTexto}`}
        titulo={a.titulo}
      >
        <Box sx={{ mt: 4, display: 'flex', alignItems: 'center', gap: 1.5, color: alpha(cores.marfim, 0.75), fontSize: '0.9rem' }}>
          <Box component="img" src="/images/silvio-sobre.webp" alt="" width={44} height={44} sx={{ width: 44, height: 44, objectFit: 'cover', objectPosition: 'top', borderRadius: '50%' }} />
          <span>
            Por <strong style={{ color: cores.marfim }}>Silvio Santana</strong> · Advogado
          </span>
        </Box>
      </PageHero>

      <Box component="section" sx={{ bgcolor: cores.marfim, position: 'relative' }}>
        <Box sx={{ maxWidth: 760, mx: 'auto', px: { xs: 2.5, md: 4 }, pt: { xs: 6, md: 9 }, pb: { xs: 8, md: 11 } }}>
          <Box
            component="article"
            dangerouslySetInnerHTML={{ __html: a.corpo }}
            sx={{
              fontSize: { xs: '1.02rem', md: '1.1rem' },
              lineHeight: 1.85,
              color: alpha(cores.tinta, 0.88),
              '& > * + *': { mt: 2.25 },
              '& h2': { mt: 5, fontFamily: fontes.titulo, fontWeight: 400, fontSize: { xs: '1.75rem', md: '2.1rem' }, lineHeight: 1.2, color: cores.tinta },
              '& strong': { fontWeight: 700, color: cores.tinta },
              '& ul': { pl: 0, listStyle: 'none', display: 'grid', gap: 1.25 },
              '& li': { position: 'relative', pl: 3.5 },
              '& li::before': { content: '""', position: 'absolute', left: 6, top: '0.72em', width: 8, height: 8, borderRadius: '2px', transform: 'rotate(45deg)', bgcolor: cores.bronze },
              '& a': { color: cores.bronzeEscuro, textDecoration: 'underline', textUnderlineOffset: 3 },
            }}
          />
          <Box sx={{ mt: 7 }}>
            <CaixaAutor />
          </Box>
          {area && (
            <Box sx={{ mt: 2, p: 3, borderRadius: 6, bgcolor: cores.areiaClara, display: 'flex', flexWrap: 'wrap', alignItems: 'center', justifyContent: 'space-between', gap: 2 }}>
              <Typography sx={{ fontWeight: 600 }}>Saiba mais sobre {area.tituloCurto}</Typography>
              <Button href={caminhoArea(area)} variant="tonal" endIcon={<Icon name="arrow_forward" />}>
                Ver área de atuação
              </Button>
            </Box>
          )}
          <Typography sx={{ mt: 3, fontSize: '0.8rem', color: 'text.secondary' }}>
            © {a.data.slice(0, 4)} Silvio Santana. Conteúdo informativo; não substitui a análise individual de cada caso.
          </Typography>
        </Box>
      </Box>

      <Secao fundo="branco" py={{ xs: 8, md: 11 }}>
        <SectionHeading eyebrow="Continue lendo" title="Outros artigos" />
        <Box sx={{ mt: 5, display: 'grid', gap: 2, gridTemplateColumns: { md: 'repeat(3, 1fr)' } }}>
          {outros.map((o, i) => (
            <ArtigoCard key={o.slug} artigo={o} delay={i} />
          ))}
        </Box>
      </Secao>
      <CtaFinal origem={`artigo-${a.slug}`} mensagem={area?.mensagem} titulo="Quer saber como isso se aplica ao seu caso?" />
    </>
  )
}
