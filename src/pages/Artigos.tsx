// Lista de artigos (/artigos). Os artigos vêm de src/content/artigos.ts; o primeiro aparece em destaque.

import Box from '@mui/material/Box'
import Typography from '@mui/material/Typography'
import { alpha } from '@mui/material/styles'
import { ArtigoCard, CaixaAutor, CtaFinal, PageHero } from '../components/blocos'
import { Secao } from '../components/ui'
import { artigos } from '../content/artigos'
import { cores } from '../theme'
import { SITE_URL } from '../config'
import { useSeo, ldTrilha, ids } from '../lib/seo'

export function Artigos() {
  useSeo({
    titulo: 'Artigos sobre INSS e Servidor Público | Silvio Santana',
    descricao:
      'Artigos de Silvio Santana, advogado, sobre aposentadoria da pessoa com deficiência, perícia do INSS, benefícios por incapacidade e previdência do servidor público.',
    caminho: '/artigos',
    jsonLd: [
      {
        '@context': 'https://schema.org',
        '@type': 'CollectionPage',
        url: `${SITE_URL}/artigos`,
        name: 'Artigos sobre direito previdenciário',
        inLanguage: 'pt-BR',
        isPartOf: { '@id': ids.site },
        author: { '@id': ids.silvio },
        mainEntity: {
          '@type': 'ItemList',
          itemListElement: artigos.map((a, i) => ({ '@type': 'ListItem', position: i + 1, url: `${SITE_URL}/artigos/${a.slug}` })),
        },
      },
      ldTrilha([
        { nome: 'Início', caminho: '/' },
        { nome: 'Artigos', caminho: '/artigos' },
      ]),
    ],
  })

  const [primeiro, ...demais] = artigos
  return (
    <>
      <PageHero
        trilha={[{ rotulo: 'Início', href: '/' }, { rotulo: 'Artigos' }]}
        eyebrow="Artigos"
        titulo="Conteúdo para entender os seus direitos"
        texto="Textos escritos por Silvio Santana para explicar, com clareza, os seus direitos junto ao INSS e à previdência do servidor público."
        icone="menu_book"
      />
      <Box component="section" sx={{ bgcolor: cores.marfim, position: 'relative' }}>
        <Box sx={{ maxWidth: 1200, mx: 'auto', px: { xs: 2.5, md: 4 }, pt: { xs: 5, md: 8 }, pb: { xs: 8, md: 12 } }}>
          <Box sx={{ display: 'grid', columnGap: 5, rowGap: 2, gridTemplateColumns: { md: '1fr 1fr' } }}>
            <Box sx={{ gridColumn: { md: 'span 2' } }}>
              <ArtigoCard artigo={primeiro} destaque />
            </Box>
            {demais.map((a, i) => (
              <ArtigoCard key={a.slug} artigo={a} delay={i} />
            ))}
          </Box>
        </Box>
      </Box>
      <Secao fundo="branco" py={{ xs: 7, md: 9 }} maxWidth="md">
        <Typography variant="eyebrow" component="p" sx={{ color: alpha(cores.tinta, 0.55), mb: 2 }}>
          Sobre o autor
        </Typography>
        <CaixaAutor />
      </Secao>
      <CtaFinal origem="artigos-final" titulo="Ficou com alguma dúvida sobre o seu caso?" />
    </>
  )
}
