// Participações do Dr. Silvio em veículos de comunicação, exibidas em /na-midia.
// Para incluir uma participação, copie o modelo abaixo para dentro da lista e preencha.
// A lista é mostrada da mais recente para a mais antiga (ordenada pela data).
//
// Campos:
//   tipo      'radio' | 'tv' | 'podcast' | 'live' | 'imprensa' (jornais, revistas e portais)
//   veiculo   nome do veículo (ex.: 'Rádio Bandeirantes', 'TV Cultura', 'Folha de S.Paulo')
//   titulo    título da matéria, entrevista ou episódio
//   data      AAAA-MM-DD
//   resumo    (opcional) uma ou duas frases sobre o tema
//   imagem    (opcional) caminho de uma imagem em public/images/midia/ (ex.: '/images/midia/band-2026.webp')
//   video     (opcional) link do YouTube; o vídeo toca na própria página
//   arquivo   (opcional) vídeo hospedado no próprio site, em public/videos/ (ex.: '/videos/live-pad.mp4').
//             Use só para vídeos comprimidos (bem abaixo de 100 MB); vídeos longos ficam melhor no YouTube.
//   arquivoAv1 (opcional) versão AV1 do mesmo vídeo (melhor qualidade no mesmo tamanho). O navegador usa a AV1
//             quando consegue e cai para o arquivo acima (H.264) nos aparelhos sem suporte.
//   vertical  (opcional) true para vídeos em pé (lives e stories), que aparecem no formato 9:16
//   link      (opcional) link para a matéria ou o episódio original
//
// Modelo:
//   {
//     tipo: 'tv',
//     veiculo: 'Nome da emissora',
//     titulo: 'Entrevista sobre a aposentadoria da pessoa com deficiência',
//     data: '2026-11-20',
//     resumo: 'Participação no programa X explicando quem pode ter direito.',
//     video: 'https://www.youtube.com/watch?v=XXXXXXXXXXX',
//     link: 'https://...',
//   },
//
// Regras da OAB (Provimento 205/2021): divulgar a participação com caráter informativo, sem promessa de resultado.

import type { IconName } from '../components/Icon'

export type TipoMidia = 'radio' | 'tv' | 'podcast' | 'live' | 'imprensa'

export interface Participacao {
  tipo: TipoMidia
  veiculo: string
  titulo: string
  data: string
  resumo?: string
  imagem?: string
  video?: string
  arquivo?: string
  arquivoAv1?: string
  vertical?: boolean
  link?: string
}

export const TIPOS_MIDIA: Record<TipoMidia, { rotulo: string; icone: IconName }> = {
  tv: { rotulo: 'Televisão', icone: 'tv' },
  radio: { rotulo: 'Rádio', icone: 'radio' },
  podcast: { rotulo: 'Podcast', icone: 'podcasts' },
  live: { rotulo: 'Lives', icone: 'play_circle' },
  imprensa: { rotulo: 'Jornais e portais', icone: 'newspaper' },
}

export const participacoes: Participacao[] = [
  // Inclua aqui as participações (veja o modelo acima)
  {
    tipo: 'live',
    veiculo: 'Instagram',
    titulo: 'Live sobre Processo Administrativo Disciplinar',
    // TODO: confirmar a data da live com o Dr. Silvio (esta é a data do arquivo enviado)
    data: '2026-12-11',
    resumo: 'Conversa ao vivo sobre o processo administrativo disciplinar (PAD) do servidor público.',
    arquivo: '/videos/live-pad.mp4',
    imagem: '/videos/live-pad-capa.jpg',
    vertical: true,
  },
]

// ---------- Galeria de fotos (bastidores de entrevistas) ----------
// Fotos em fotos-originais/midia/; rode npm run imagens para gerar public/images/midia/<foto>.webp e <foto>-800.webp.
// largura/altura: tamanho da foto, para a grade reservar o espaço certo antes de a imagem carregar.
export interface FotoMidia {
  foto: string
  veiculo: string
  legenda: string
  largura: number
  altura: number
}

export const galeria: FotoMidia[] = [
  { foto: 'radio-z-03', veiculo: 'Rádio Z 96,5 FM', legenda: 'Dr. Silvio Santana em entrevista na Rádio Z 96,5 FM', largura: 1600, altura: 1452 },
  { foto: 'cnn-brasil', veiculo: 'CNN Brasil', legenda: 'Entrevista à CNN Brasil', largura: 1600, altura: 1950 },
  { foto: 'radio-z-01', veiculo: 'Rádio Z 96,5 FM', legenda: 'Dr. Silvio Santana em entrevista na Rádio Z 96,5 FM', largura: 1600, altura: 972 },
  { foto: 'radio-z-10', veiculo: 'Rádio Z 96,5 FM', legenda: 'Dr. Silvio Santana em entrevista na Rádio Z 96,5 FM', largura: 1600, altura: 2133 },
  { foto: 'radio-z-12', veiculo: 'Rádio Z 96,5 FM', legenda: 'Dr. Silvio Santana em entrevista na Rádio Z 96,5 FM', largura: 1600, altura: 1126 },
  { foto: 'radio-z-04', veiculo: 'Rádio Z 96,5 FM', legenda: 'Dr. Silvio Santana em entrevista na Rádio Z 96,5 FM', largura: 1600, altura: 898 },
  { foto: 'radio-z-06', veiculo: 'Rádio Z 96,5 FM', legenda: 'Dr. Silvio Santana em entrevista na Rádio Z 96,5 FM', largura: 1600, altura: 2133 },
  { foto: 'radio-z-07', veiculo: 'Rádio Z 96,5 FM', legenda: 'Dr. Silvio Santana em entrevista na Rádio Z 96,5 FM', largura: 1600, altura: 1200 },
  { foto: 'radio-z-09', veiculo: 'Rádio Z 96,5 FM', legenda: 'Dr. Silvio Santana em entrevista na Rádio Z 96,5 FM', largura: 1600, altura: 1639 },
  { foto: 'radio-z-14', veiculo: 'Rádio Z 96,5 FM', legenda: 'Dr. Silvio Santana em entrevista na Rádio Z 96,5 FM', largura: 1600, altura: 905 },
  { foto: 'radio-z-11', veiculo: 'Rádio Z 96,5 FM', legenda: 'Estúdio da Rádio Z 96,5 FM', largura: 1600, altura: 2133 },
  { foto: 'radio-z-05', veiculo: 'Rádio Z 96,5 FM', legenda: 'Dr. Silvio Santana em entrevista na Rádio Z 96,5 FM', largura: 1600, altura: 896 },
  { foto: 'radio-z-13', veiculo: 'Rádio Z 96,5 FM', legenda: 'Dr. Silvio Santana em entrevista na Rádio Z 96,5 FM', largura: 1600, altura: 903 },
  { foto: 'radio-z-08', veiculo: 'Rádio Z 96,5 FM', legenda: 'Dr. Silvio Santana em entrevista na Rádio Z 96,5 FM', largura: 1600, altura: 1200 },
  { foto: 'radio-z-02', veiculo: 'Rádio Z 96,5 FM', legenda: 'Dr. Silvio Santana em entrevista na Rádio Z 96,5 FM', largura: 1600, altura: 902 },
]

export const participacoesOrdenadas = () => [...participacoes].sort((a, b) => b.data.localeCompare(a.data))

// Data por extenso: '2026-11-20' → '20 de novembro de 2026'
export function dataPorExtenso(data: string) {
  const [a, m, d] = data.split('-').map(Number)
  const meses = ['janeiro', 'fevereiro', 'março', 'abril', 'maio', 'junho', 'julho', 'agosto', 'setembro', 'outubro', 'novembro', 'dezembro']
  return `${d} de ${meses[m - 1]} de ${a}`
}

// ID do vídeo a partir de um link do YouTube (watch, youtu.be, shorts ou embed)
export function idYoutube(url: string) {
  return url.match(/(?:youtu\.be\/|v=|shorts\/|embed\/)([\w-]{11})/)?.[1] ?? null
}
