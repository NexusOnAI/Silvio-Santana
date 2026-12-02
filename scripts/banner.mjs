// Letreiro "SILVIO SANTANA" (fonte ANSI Shadow) que aparece no topo do código-fonte de cada página
// (Ctrl+U no navegador). Usado por scripts/prerender.mjs.

const LETRAS = {
  S: ['███████╗', '██╔════╝', '███████╗', '╚════██║', '███████║', '╚══════╝'],
  I: ['██╗', '██║', '██║', '██║', '██║', '╚═╝'],
  L: ['██╗     ', '██║     ', '██║     ', '██║     ', '███████╗', '╚══════╝'],
  V: ['██╗   ██╗', '██║   ██║', '██║   ██║', '╚██╗ ██╔╝', ' ╚████╔╝ ', '  ╚═══╝  '],
  O: [' ██████╗ ', '██╔═══██╗', '██║   ██║', '██║   ██║', '╚██████╔╝', ' ╚═════╝ '],
  A: [' █████╗ ', '██╔══██╗', '███████║', '██╔══██║', '██║  ██║', '╚═╝  ╚═╝'],
  N: ['███╗   ██╗', '████╗  ██║', '██╔██╗ ██║', '██║╚██╗██║', '██║ ╚████║', '╚═╝  ╚═══╝'],
  T: ['████████╗', '╚══██╔══╝', '   ██║   ', '   ██║   ', '   ██║   ', '   ╚═╝   '],
}

const palavra = (texto) => LETRAS.S.map((_, linha) => [...texto].map((l) => LETRAS[l][linha]).join(' ').trimEnd())

export function banner(siteUrl) {
  const linhas = [
    '',
    ...palavra('SILVIO'),
    '',
    ...palavra('SANTANA'),
    '',
    'A D V O G A D O   ·   O A B / S P   4 9 3 . 3 0 5',
    '',
    'Direito Previdenciário · INSS e Servidor Público',
    'São Paulo/SP e online em todo o Brasil',
    siteUrl,
    '',
  ]
  return `<!--\n${linhas.map((l) => (l ? '    ' + l : '')).join('\n')}\n-->`
}
