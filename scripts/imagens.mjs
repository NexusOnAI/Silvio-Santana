// Gera as imagens otimizadas de public/images/ a partir de fotos-originais/:
// fotos em WebP, logo (monograma e assinatura completa, em versão clara e escura), favicon, ícone do iPhone
// e a imagem de compartilhamento og-image.jpg.
// Para trocar uma foto: substitua o original mantendo o nome e rode npm run imagens

import sharp from 'sharp'
import { mkdirSync, readdirSync, statSync } from 'node:fs'
import { fileURLToPath } from 'node:url'
import { dirname, join } from 'node:path'

const raiz = join(dirname(fileURLToPath(import.meta.url)), '..')
const origem = join(raiz, 'fotos-originais')
const destino = join(raiz, 'public', 'images')
mkdirSync(join(destino, 'cards'), { recursive: true })
mkdirSync(join(destino, 'midia'), { recursive: true })

const kb = (arquivo) => `${Math.round(statSync(arquivo).size / 1024)} KB`

// Realce das fotos da galeria Na Mídia (muitas são prints de transmissão ao vivo, pequenas e com compressão):
// fotos pequenas são ampliadas até a largura pedida, com um leve filtro contra ruído, mais contraste, cor e nitidez.
async function realce(entrada, largura) {
  const { width } = await sharp(entrada).metadata()
  let imagem = sharp(entrada).rotate().resize({ width: largura, kernel: 'lanczos3' })
  if (width < 1300) imagem = imagem.median(3)
  // Fotos que já são grandes recebem nitidez mais suave na versão reduzida
  const forte = width < largura * 1.2
  return imagem
    .linear(1.06, -7)
    .modulate({ saturation: 1.06 })
    .sharpen(forte ? { sigma: 1.1, m1: 0.6, m2: 2.2, x1: 2, y2: 12, y3: 20 } : { sigma: 0.7, m1: 0.4, m2: 1.2 })
}

// ---------- Fotos ----------
const fotos = [
  ['silvio-hero.jpg', 'silvio-hero-800.webp', 800],
  ['silvio-hero.jpg', 'silvio-hero-1200.webp', 1200],
  ['silvio-sobre.jpg', 'silvio-sobre.webp', 1400],
  ['silvio-cta.jpg', 'silvio-cta.webp', 1400],
  // Cards no tamanho original (1600 px), para ficarem nítidos em telas de alta densidade
  ...['coluna', 'visao', 'audicao', 'mobilidade', 'acidente', 'mental', 'outra', 'ir-casal', 'ir-cancer', 'ir-cardiopatia', 'ir-visao', 'ir-parkinson', 'ir-nefropatia', 'ir-alzheimer'].flatMap((n) => [
    [`cards/${n}.jpg`, `cards/${n}.webp`, 1600],
    [`cards/${n}.jpg`, `cards/${n}-800.webp`, 800],
  ]),
  // Fundo da estátua da Justiça (quadro do vídeo original, 2732 px): versão para celular/notebook e para telas grandes
  ['fundo-justica.jpg', 'fundo-justica-1600.webp', 1600],
  ['fundo-justica.jpg', 'fundo-justica-2560.webp', 2560],
  // Galeria da página Na Mídia (fotos-originais/midia/): versão grande (ampliada) e de 800 px (grade)
  ...readdirSync(join(origem, 'midia')).flatMap((arquivo) => {
    const n = arquivo.replace(/\.\w+$/, '')
    return [
      [`midia/${arquivo}`, `midia/${n}.webp`, 1600, true],
      [`midia/${arquivo}`, `midia/${n}-800.webp`, 800, true],
    ]
  }),
]
for (const [entrada, saida, largura, realcar] of fotos) {
  const arquivo = join(destino, saida)
  const imagem = realcar ? await realce(join(origem, entrada), largura) : sharp(join(origem, entrada)).resize({ width: largura, withoutEnlargement: true, kernel: 'lanczos3' }).sharpen({ sigma: 0.5 })
  await imagem
    // Qualidade alta: diferença de compressão praticamente invisível
    .webp({ quality: 94, smartSubsample: true, effort: 6 })
    .toFile(arquivo)
  console.log(`${saida.padEnd(28)} ${kb(arquivo)}`)
}

// ---------- Logo ----------
// O original (logo-ss.png) é preto sobre branco. A tinta vira transparência: quanto mais escuro o pixel, mais opaco.
const COR_CLARA = [244, 239, 230] // marfim, para fundos escuros
const COR_ESCURA = [14, 17, 16] // tinta, para fundos claros

const { data: cinza, info } = await sharp(join(origem, 'logo-ss.png')).greyscale().raw().toBuffer({ resolveWithObject: true })
const W = info.width
const H = info.height
const tinta = (x, y) => 255 - cinza[y * W + x]

// Linhas com tinta, para separar o monograma (em cima) da assinatura "SILVIO SANTANA / ADVOGADO" (embaixo)
const linhaTemTinta = Array.from({ length: H }, (_, y) => {
  for (let x = 0; x < W; x++) if (tinta(x, y) > 60) return true
  return false
})
const caixa = (y0, y1) => {
  let minX = W, maxX = 0, minY = H, maxY = 0
  for (let y = y0; y < y1; y++)
    for (let x = 0; x < W; x++)
      if (tinta(x, y) > 60) {
        minX = Math.min(minX, x); maxX = Math.max(maxX, x)
        minY = Math.min(minY, y); maxY = Math.max(maxY, y)
      }
  return { left: minX, top: minY, width: maxX - minX + 1, height: maxY - minY + 1 }
}
// Primeira faixa vazia de pelo menos 20 linhas depois do meio da imagem = fim do monograma
let corte = Math.round(H * 0.55)
for (let y = Math.round(H * 0.5), vazias = 0; y < H; y++) {
  vazias = linhaTemTinta[y] ? 0 : vazias + 1
  if (vazias >= 20) { corte = y - 10; break }
}
const caixaMarca = caixa(0, corte)
const caixaCompleta = caixa(0, H)

async function colorir(regiao, [r, g, b], margem = 0) {
  const { left, top, width, height } = regiao
  const px = Buffer.alloc(width * height * 4)
  for (let y = 0; y < height; y++)
    for (let x = 0; x < width; x++) {
      const i = (y * width + x) * 4
      const a = tinta(left + x, top + y)
      px[i] = r; px[i + 1] = g; px[i + 2] = b
      px[i + 3] = a < 14 ? 0 : Math.min(255, Math.round((a - 14) * 1.08))
    }
  return sharp(px, { raw: { width, height, channels: 4 } })
    .extend({ top: margem, bottom: margem, left: margem, right: margem, background: { r: 0, g: 0, b: 0, alpha: 0 } })
    .png()
    .toBuffer()
}

const marcaClara = await colorir(caixaMarca, COR_CLARA)
const marcaEscura = await colorir(caixaMarca, COR_ESCURA)
const completaClara = await colorir(caixaCompleta, COR_CLARA)
const completaEscura = await colorir(caixaCompleta, COR_ESCURA)

const salvar = async (buffer, nome, largura) => {
  const arquivo = join(destino, nome)
  await sharp(buffer).resize({ width: largura }).webp({ quality: 92, alphaQuality: 100, effort: 6 }).toFile(arquivo)
  console.log(`${nome.padEnd(28)} ${kb(arquivo)}`)
}
await salvar(marcaClara, 'logo-marca-clara.webp', 256)
await salvar(marcaEscura, 'logo-marca-escura.webp', 256)
await salvar(completaClara, 'logo-completo-claro.webp', 640)
await salvar(completaEscura, 'logo-completo-escuro.webp', 640)

// Ícones: monograma marfim sobre quadrado grafite arredondado
async function icone(lado, arquivo) {
  const interno = Math.round(lado * 0.62)
  const marca = await sharp(marcaClara).resize({ width: interno, height: interno, fit: 'contain', background: { r: 0, g: 0, b: 0, alpha: 0 } }).toBuffer()
  const raio = Math.round(lado * 0.22)
  const fundo = Buffer.from(`<svg width="${lado}" height="${lado}" xmlns="http://www.w3.org/2000/svg">
    <defs><linearGradient id="g" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#232826"/><stop offset="1" stop-color="#0e1110"/></linearGradient></defs>
    <rect width="${lado}" height="${lado}" rx="${raio}" fill="url(#g)"/></svg>`)
  await sharp(fundo)
    .composite([{ input: marca, gravity: 'center' }])
    .png({ compressionLevel: 9 })
    .toFile(arquivo)
}
await icone(64, join(raiz, 'public', 'favicon.png'))
await icone(180, join(raiz, 'public', 'apple-touch-icon.png'))
console.log('favicon.png, apple-touch-icon.png')

// ---------- Imagem de compartilhamento (WhatsApp, redes sociais) ----------
const OW = 1200, OH = 630
const foto = await sharp(join(origem, 'silvio-hero.jpg')).resize({ width: 500, height: OH, fit: 'cover', position: 'top' }).toBuffer()
const marcaOg = await sharp(marcaClara).resize({ height: 84 }).toBuffer()
const texto = Buffer.from(`<svg width="${OW}" height="${OH}" xmlns="http://www.w3.org/2000/svg">
  <defs><linearGradient id="f" x1="0" x2="1"><stop offset="0" stop-color="#121514"/><stop offset="1" stop-color="#121514" stop-opacity="0"/></linearGradient></defs>
  <rect x="700" y="0" width="140" height="${OH}" fill="url(#f)"/>
  <text x="72" y="222" font-family="Arial, sans-serif" font-size="20" font-weight="700" letter-spacing="5" fill="#d6b77f">ADVOCACIA PREVIDENCIÁRIA</text>
  <text font-family="Georgia, serif" font-size="56" fill="#f4efe6"><tspan x="72" y="300">INSS e Servidor Público,</tspan><tspan x="72" y="368">com estratégia e</tspan><tspan x="72" y="436">análise individual.</tspan></text>
  <text x="72" y="540" font-family="Georgia, serif" font-size="30" fill="#f4efe6">Silvio Santana</text>
  <text x="72" y="574" font-family="Arial, sans-serif" font-size="16" letter-spacing="4" fill="#d6b77f">ADVOGADO · OAB/SP 493.305</text>
</svg>`)
const og = join(destino, 'og-image.jpg')
await sharp({ create: { width: OW, height: OH, channels: 3, background: '#121514' } })
  .composite([
    { input: foto, left: 700, top: 0 },
    { input: texto, left: 0, top: 0 },
    { input: marcaOg, left: 72, top: 72 },
  ])
  .jpeg({ quality: 90, mozjpeg: true })
  .toFile(og)
console.log(`og-image.jpg                 ${kb(og)}`)
