// Pré-renderização: depois do vite build, gera um HTML completo para cada página do site
// (conteúdo, CSS crítico, título, descrição e dados estruturados). Assim o Google e o WhatsApp
// leem a página pronta, e o React só "hidrata" o HTML no navegador.
// Também gera sitemap.xml e robots.txt com o domínio do .env (VITE_SITE_URL).

import { readFileSync, writeFileSync, mkdirSync, rmSync } from 'node:fs'
import { fileURLToPath, pathToFileURL } from 'node:url'
import { dirname, join } from 'node:path'
import { banner } from './banner.mjs'

const raiz = join(dirname(fileURLToPath(import.meta.url)), '..')
const dist = join(raiz, 'dist')

const env = readFileSync(join(raiz, '.env'), 'utf8')
const siteUrl = (env.match(/^VITE_SITE_URL=(.*)$/m)?.[1] ?? '').trim().replace(/\/$/, '')
if (!siteUrl || siteUrl.includes('seudominio')) console.warn('Atenção: VITE_SITE_URL ainda não foi configurado no .env')

const { render, paginas } = await import(pathToFileURL(join(raiz, 'dist-ssr', 'entry-server.js')).href)
const modelo = readFileSync(join(dist, 'index.html'), 'utf8')
// Letreiro "SILVIO SANTANA" no topo do código-fonte (logo depois do charset, que precisa vir primeiro)
const topo = banner(siteUrl).replace(/\n/g, '\n    ')

for (const p of paginas) {
  const { html, estilos, head } = render(p.caminho)
  // Funções no replace: o conteúdo pode ter "$", que o replace com texto interpretaria como padrão
  const pagina = modelo
    .replace('<!--app-banner-->', () => topo)
    .replace('<!--app-head-->', () => head)
    // Uma tag <style> por linha, para o código-fonte ficar legível
    .replace('<!--app-styles-->', () => estilos.replace(/<\/style><style/g, '</style>\n    <style'))
    .replace('<!--app-html-->', () => html)
  // Sem espaços sobrando no fim das linhas (o conteúdo do #root é uma linha só e não é afetado)
  const limpa = pagina.replace(/[ \t]+$/gm, '')
  // "/" → dist/index.html ; "/areas/x" → dist/areas/x/index.html ; "/404" → dist/404.html
  const arquivo =
    p.caminho === '/' ? join(dist, 'index.html') : p.caminho === '/404' ? join(dist, '404.html') : join(dist, p.caminho, 'index.html')
  mkdirSync(dirname(arquivo), { recursive: true })
  writeFileSync(arquivo, limpa)
  console.log(`${p.caminho.padEnd(52)} ${Math.round(limpa.length / 1024)} KB`)
}

// lastmod só para páginas com data real (artigos). Usar a data do build em todas faria o Google
// passar a ignorar o lastmod do site inteiro.
const urls = paginas
  .filter((p) => p.sitemap !== false)
  .map((p) =>
    [
      '  <url>',
      `    <loc>${siteUrl}${p.caminho}</loc>`,
      p.data && `    <lastmod>${p.data}</lastmod>`,
      `    <priority>${p.prioridade.toFixed(1)}</priority>`,
      '  </url>',
    ]
      .filter(Boolean)
      .join('\n')
  )
writeFileSync(
  join(dist, 'sitemap.xml'),
  `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls.join('\n')}
</urlset>
`
)
writeFileSync(join(dist, 'robots.txt'), `User-agent: *\nAllow: /\n\nSitemap: ${siteUrl}/sitemap.xml\n`)
console.log(`sitemap.xml (${urls.length} páginas) e robots.txt`)

rmSync(join(raiz, 'dist-ssr'), { recursive: true, force: true })
