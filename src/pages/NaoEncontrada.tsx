// Página 404.

import Box from '@mui/material/Box'
import Button from '@mui/material/Button'
import { PageHero } from '../components/blocos'
import { Icon } from '../components/Icon'
import { useSeo } from '../lib/seo'

export function NaoEncontrada() {
  useSeo({ titulo: 'Página não encontrada | Silvio Santana', descricao: 'Esta página não existe ou mudou de endereço.', caminho: '/404', robots: 'noindex, follow' })
  return (
    <Box sx={{ minHeight: '80vh', bgcolor: 'secondary.main' }}>
      <PageHero
        trilha={[{ rotulo: 'Início', href: '/' }, { rotulo: 'Página não encontrada' }]}
        eyebrow="Erro 404"
        titulo="Esta página não existe ou mudou de endereço."
        texto="O site foi reorganizado. Você encontra todas as áreas de atuação na página inicial."
        icone="travel_explore"
        acoes={
          <Button href="/" variant="contained" size="large" startIcon={<Icon name="home" />}>
            Ir para a página inicial
          </Button>
        }
      />
    </Box>
  )
}
