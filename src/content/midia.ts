// Participações do Dr. Silvio em veículos de comunicação, exibidas em /na-midia.
// Para incluir uma participação, copie o modelo abaixo para dentro da lista e preencha.
// A lista é mostrada da mais recente para a mais antiga (ordenada pela data).
//
// Campos:
//   tipo      'radio' | 'tv' | 'podcast' | 'imprensa' (jornais, revistas e portais)
//   veiculo   nome do veículo (ex.: 'Rádio Bandeirantes', 'TV Cultura', 'Folha de S.Paulo')
//   titulo    título da matéria, entrevista ou episódio
//   data      AAAA-MM-DD
//   resumo    (opcional) uma ou duas frases sobre o tema
//   imagem    (opcional) caminho de uma imagem em public/images/midia/ (ex.: '/images/midia/band-2026.webp')
//   video     (opcional) link do YouTube; o vídeo toca na própria página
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

export type TipoMidia = 'radio' | 'tv' | 'podcast' | 'imprensa'

export interface Participacao {
  tipo: TipoMidia
  veiculo: string
  titulo: string
  data: string
  resumo?: string
  imagem?: string
  video?: string
  link?: string
}

export const TIPOS_MIDIA: Record<TipoMidia, { rotulo: string; icone: IconName }> = {
  tv: { rotulo: 'Televisão', icone: 'tv' },
  radio: { rotulo: 'Rádio', icone: 'radio' },
  podcast: { rotulo: 'Podcast', icone: 'podcasts' },
  imprensa: { rotulo: 'Jornais e portais', icone: 'newspaper' },
}

export const participacoes: Participacao[] = [
  // Inclua aqui as participações (veja o modelo acima)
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
