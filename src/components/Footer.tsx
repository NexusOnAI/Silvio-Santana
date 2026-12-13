// Rodapé: assinatura completa, áreas de atuação, escritório e contatos.

import Box from '@mui/material/Box'
import ButtonBase from '@mui/material/ButtonBase'
import Container from '@mui/material/Container'
import Typography from '@mui/material/Typography'
import { alpha } from '@mui/material/styles'
import { Icon, WhatsAppIcon, type IconName } from './Icon'
import { areasDoGrupo, caminhoArea, GRUPOS, type Grupo } from '../content/areas'
import { cores, easeOut } from '../theme'
import { EMAIL, INSTAGRAM, NOME, OAB, TELEFONE_TEXTO } from '../config'
import { linkWhatsApp, track } from '../lib/analytics'

const titulo = { color: cores.bronzeClaro, mb: 2 } as const
const link = {
  justifyContent: 'flex-start',
  gap: 1.25,
  py: 0.6,
  fontSize: '0.92rem',
  color: alpha(cores.marfim, 0.62),
  textAlign: 'left',
  borderRadius: 1,
  transition: `color .3s, transform .3s ${easeOut}`,
} as const

function ColunaAreas({ grupo }: { grupo: Grupo }) {
  return (
    <Box>
      <Typography variant="eyebrow" component="p" sx={titulo}>
        {GRUPOS[grupo].titulo}
      </Typography>
      <Box sx={{ display: 'grid' }}>
        {areasDoGrupo(grupo).map((a) => (
          <ButtonBase key={a.slug} href={caminhoArea(a)} sx={link}>
            {a.tituloCurto}
          </ButtonBase>
        ))}
      </Box>
    </Box>
  )
}

export function Footer() {
  const contatos: { icone?: IconName; whats?: boolean; rotulo: string; href: string; externo?: boolean }[] = [
    { whats: true, rotulo: TELEFONE_TEXTO, href: linkWhatsApp(), externo: true },
    { icone: 'mail', rotulo: EMAIL, href: `mailto:${EMAIL}` },
    { icone: 'public', rotulo: INSTAGRAM.usuario, href: INSTAGRAM.url, externo: true },
    { icone: 'location_on', rotulo: 'São Paulo/SP · online em todo o Brasil', href: '/#contato' },
  ]

  return (
    <Box component="footer" sx={{ bgcolor: cores.tinta, color: alpha(cores.marfim, 0.62), pt: { xs: 8, md: 11 }, pb: { xs: 12, md: 4 } }}>
      <Container maxWidth="lg" sx={{ px: { xs: 2.5, md: 4 } }}>
        <Box
          sx={{
            display: 'grid',
            gap: { xs: 5, md: 4 },
            gridTemplateColumns: { xs: '1fr 1fr', md: '1.3fr 1.2fr 1fr 1.2fr' },
          }}
        >
          <Box sx={{ gridColumn: { xs: '1 / -1', md: 'auto' } }}>
            <Box component="img" src="/images/logo-completo-claro.webp" alt="Silvio Santana Advogado" width={200} height={190} loading="lazy" sx={{ width: 168, height: 'auto' }} />
            <Typography sx={{ mt: 3, maxWidth: 300, fontSize: '0.92rem', color: alpha(cores.marfim, 0.6) }}>
              Advocacia previdenciária para segurados do INSS e servidores públicos, com análise individual e orientação clara.
            </Typography>
            <Box
              sx={{
                mt: 2.5,
                display: 'inline-flex',
                alignItems: 'center',
                gap: 1,
                px: 1.5,
                py: 0.6,
                borderRadius: 2,
                border: `1px solid ${alpha(cores.bronze, 0.3)}`,
                fontSize: '0.78rem',
                fontWeight: 600,
                color: cores.bronzeClaro,
              }}
            >
              <Icon name="verified" sx={{ fontSize: 16 }} />
              {OAB}
            </Box>
          </Box>

          <ColunaAreas grupo="inss" />

          <Box sx={{ display: 'grid', gap: 4, alignContent: 'start' }}>
            <ColunaAreas grupo="servidor" />
            <ColunaAreas grupo="ir" />
            <Box>
              <Typography variant="eyebrow" component="p" sx={titulo}>
                Escritório
              </Typography>
              <Box sx={{ display: 'grid' }}>
                {[
                  ['/#sobre', 'Sobre'],
                  ['/#como-funciona', 'Como funciona'],
                  ['/artigos', 'Blog'],
                  ['/na-midia', 'Na Mídia'],
                ].map(([href, rotulo]) => (
                  <ButtonBase key={href} href={href} sx={link}>
                    {rotulo}
                  </ButtonBase>
                ))}
              </Box>
            </Box>
          </Box>

          <Box sx={{ gridColumn: { xs: '1 / -1', md: 'auto' } }}>
            <Typography variant="eyebrow" component="p" sx={titulo}>
              Contato
            </Typography>
            <Box sx={{ display: 'grid' }}>
              {contatos.map((c) => (
                <ButtonBase
                  key={c.rotulo}
                  href={c.href}
                  target={c.externo ? '_blank' : undefined}
                  rel={c.externo ? 'noopener' : undefined}
                  onClick={c.whats ? () => track('generate_lead', { origem: 'rodape' }) : undefined}
                  sx={{ ...link, overflowWrap: 'anywhere' }}
                >
                  {c.whats ? <WhatsAppIcon sx={{ fontSize: 18, color: cores.bronzeClaro }} /> : <Icon name={c.icone!} sx={{ fontSize: 18, color: cores.bronzeClaro }} />}
                  {c.rotulo}
                </ButtonBase>
              ))}
            </Box>
          </Box>
        </Box>

        <Box
          sx={{
            mt: { xs: 7, md: 9 },
            pt: 3,
            borderTop: `1px solid ${alpha(cores.marfim, 0.08)}`,
            display: 'flex',
            flexDirection: { xs: 'column', md: 'row' },
            gap: 2,
            justifyContent: 'space-between',
            fontSize: '0.78rem',
          }}
        >
          {/* Uma frase por linha (no celular, cada uma quebra naturalmente, sem palavra sozinha no fim) */}
          <Typography sx={{ fontSize: 'inherit', color: alpha(cores.marfim, 0.42), textWrap: 'pretty' }}>
            As informações deste site têm caráter informativo e não substituem a análise individual de cada caso.
            <Box component="br" sx={{ display: { xs: 'none', sm: 'inline' } }} /> Não há garantia de resultado.
          </Typography>
          <Typography sx={{ fontSize: 'inherit', color: alpha(cores.marfim, 0.5) }}>
            © {new Date().getFullYear()} {NOME} · {OAB}
          </Typography>
        </Box>
      </Container>
    </Box>
  )
}
