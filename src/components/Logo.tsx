// Marca: monograma SS + nome.

import ButtonBase from '@mui/material/ButtonBase'
import Box from '@mui/material/Box'
import { cores, fontes } from '../theme'

export function Logo({ onClick, claro = true }: { onClick?: () => void; claro?: boolean }) {
  return (
    <ButtonBase href="/" onClick={onClick} aria-label="Silvio Santana, Advogado — página inicial" sx={{ gap: 1.5, minWidth: 0 }}>
      <Box
        component="img"
        src={claro ? '/images/logo-marca-clara.webp' : '/images/logo-marca-escura.webp'}
        alt=""
        width={40}
        height={40}
        sx={{ width: { xs: 32, md: 38 }, height: 'auto' }}
      />
      <Box sx={{ display: 'flex', flexDirection: 'column', lineHeight: 1.1, textAlign: 'left', minWidth: 0, pl: 1.5, borderLeft: `1px solid ${claro ? cores.linhaClara : cores.linha}` }}>
        <Box
          component="span"
          sx={{ fontFamily: fontes.titulo, fontSize: { xs: '1.2rem', md: '1.32rem' }, letterSpacing: '0.02em', whiteSpace: 'nowrap', color: claro ? cores.marfim : cores.tinta }}
        >
          Silvio Santana
        </Box>
        <Box
          component="span"
          sx={{ mt: 0.4, fontSize: '0.56rem', fontWeight: 700, letterSpacing: '0.32em', textTransform: 'uppercase', whiteSpace: 'nowrap', color: claro ? cores.bronzeClaro : cores.bronzeEscuro }}
        >
          Advogado
        </Box>
      </Box>
    </ButtonBase>
  )
}
