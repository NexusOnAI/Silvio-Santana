// Feedbacks de clientes (/feedbacks). Fica com noindex (fora do Google) até a aprovação do Dr. Silvio:
// para liberar, troque ROBOTS por 'index, follow' e inclua a página no sitemap (src/entry-server.tsx).

import Box from '@mui/material/Box'
import Typography from '@mui/material/Typography'
import { alpha } from '@mui/material/styles'
import { CtaFinal, PageHero } from '../components/blocos'
import { Icon } from '../components/Icon'
import { Reveal } from '../components/ui'
import { feedbacks } from '../content/feedbacks'
import { cores, fontes } from '../theme'
import { useSeo } from '../lib/seo'

const ROBOTS = 'noindex, follow'

export function Feedbacks() {
  useSeo({
    titulo: 'Feedbacks | Silvio Santana · Advogado',
    descricao: 'O que dizem as pessoas atendidas por Silvio Santana, advogado.',
    caminho: '/feedbacks',
    robots: ROBOTS,
  })

  return (
    <>
      <PageHero
        trilha={[{ rotulo: 'Início', href: '/' }, { rotulo: 'Feedbacks' }]}
        eyebrow="Feedbacks"
        titulo="O que dizem as pessoas que atendemos"
        texto="Relatos sobre a experiência de atendimento com a nossa equipe."
        icone="format_quote"
      />
      <Box component="section" sx={{ bgcolor: cores.marfim, position: 'relative' }}>
        <Box sx={{ maxWidth: 1200, mx: 'auto', px: { xs: 2.5, md: 4 }, pt: { xs: 5, md: 8 }, pb: { xs: 8, md: 12 } }}>
          <Box sx={{ columns: { xs: 1, md: 2, lg: 3 }, columnGap: 2 }}>
            {feedbacks.map((f, i) => (
              <Reveal key={i} delay={i % 3} sx={{ breakInside: 'avoid', mb: 2 }}>
                <Box component="figure" sx={{ m: 0, p: 3.5, borderRadius: 7, bgcolor: '#fff', border: `1px solid ${alpha(cores.tinta, 0.06)}` }}>
                  <Icon name="format_quote" sx={{ fontSize: 34, color: cores.bronze }} />
                  <Typography component="blockquote" sx={{ m: 0, mt: 1, fontSize: '0.98rem', lineHeight: 1.75 }}>
                    {f.texto}
                  </Typography>
                  <Box component="figcaption" sx={{ mt: 3, pt: 2, borderTop: `1px solid ${cores.areia}`, display: 'flex', alignItems: 'center', gap: 1.5 }}>
                    <Box sx={{ display: 'grid', placeItems: 'center', width: 42, height: 42, bgcolor: cores.grafite, color: cores.bronzeClaro, fontFamily: fontes.titulo, fontSize: '1.3rem' }}>
                      {f.autor[0]}
                    </Box>
                    <Box sx={{ lineHeight: 1.3 }}>
                      <Typography sx={{ fontWeight: 700, fontSize: '0.92rem' }}>{f.autor}</Typography>
                      {f.local && <Typography sx={{ fontSize: '0.8rem', color: 'text.secondary' }}>{f.local}</Typography>}
                    </Box>
                    {f.tema && (
                      <Box sx={{ ml: 'auto', px: 1.25, py: 0.4, borderRadius: 2, bgcolor: alpha(cores.bronze, 0.14), color: cores.bronzeEscuro, fontSize: '0.72rem', fontWeight: 700 }}>{f.tema}</Box>
                    )}
                  </Box>
                </Box>
              </Reveal>
            ))}
          </Box>
          <Typography sx={{ mt: 6, mx: 'auto', maxWidth: 720, textAlign: 'center', fontSize: '0.8rem', color: 'text.secondary' }}>
            Relatos publicados com autorização, identificados apenas pelo primeiro nome e inicial para preservar a privacidade. Cada caso é único e depende de análise individual; não há garantia de resultado.
          </Typography>
        </Box>
      </Box>
      <CtaFinal origem="feedbacks-final" titulo="Quer entender o seu caso?" />
    </>
  )
}
