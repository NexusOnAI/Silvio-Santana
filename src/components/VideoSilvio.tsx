// Vídeo do Silvio dentro do mockup de iPhone. O vídeo ocupa a área transparente da tela do PNG.

import Box from '@mui/material/Box'
import { alpha } from '@mui/material/styles'
import { cores } from '../theme'

export function VideoSilvio() {
  return (
    <Box sx={{ position: 'relative', aspectRatio: '389 / 800', width: { xs: 'min(100%, 18rem)', md: '19rem' }, mx: 'auto' }}>
      <Box
        component="video"
        controls
        controlsList="nodownload noplaybackrate"
        disablePictureInPicture
        playsInline
        preload="metadata"
        poster="/videos/apresentacao-capa.jpg"
        width={720}
        height={1460}
        sx={{
          position: 'absolute',
          top: '1.75%',
          left: '4.37%',
          width: '91.52%',
          height: '96.62%',
          objectFit: 'cover',
          borderRadius: '11% / 5.2%',
          bgcolor: cores.tinta,
        }}
      >
        <source src="/videos/apresentacao.mp4" type="video/mp4" />
        Seu navegador não reproduz vídeos.
      </Box>
      <Box
        component="img"
        src="/images/mockup-iphone.png"
        alt=""
        width={389}
        height={800}
        loading="lazy"
        sx={{ position: 'absolute', inset: 0, width: '100%', height: '100%', pointerEvents: 'none', filter: `drop-shadow(0 30px 50px ${alpha('#000', 0.45)})` }}
      />
    </Box>
  )
}
