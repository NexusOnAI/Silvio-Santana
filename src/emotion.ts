// Cache do Emotion (motor de estilos do Material UI), igual no servidor e no navegador,
// para o navegador reaproveitar o CSS gerado na pré-renderização.
import createCache from '@emotion/cache'

export const criarCacheEmotion = () => createCache({ key: 'css', prepend: true })
