// Inserisce in dist/index.html l'HTML della pagina e i dati strutturati delle FAQ.
import { readFile, rm, writeFile } from 'node:fs/promises'
import { fileURLToPath, pathToFileURL } from 'node:url'
import { loadEnv } from 'vite'

const root = fileURLToPath(new URL('..', import.meta.url))
const distHtml = `${root}dist/index.html`
const ssrEntry = pathToFileURL(`${root}dist-ssr/entry-server.js`).href

const { render, faqJsonLd } = await import(ssrEntry)
let html = await readFile(distHtml, 'utf8')

if (!html.includes('<div id="root"></div>')) throw new Error('Segnaposto #root non trovato in dist/index.html')
html = html.replace('<div id="root"></div>', `<div id="root">${render()}</div>`)
html = html.replace('</head>', `    <script type="application/ld+json">${faqJsonLd().replace(/</g, '\u003c')}</script>\n  </head>`)

await writeFile(distHtml, html)
await rm(`${root}dist-ssr`, { recursive: true, force: true })
// I file di public/ vengono copiati così come sono: sostituiamo qui il segnaposto del dominio.
const siteUrl = loadEnv('production', root, 'VITE_').VITE_SITE_URL?.replace(/\/+$/, '')
if (!siteUrl) throw new Error('VITE_SITE_URL non definita (vedi .env)')
for (const file of ['robots.txt', 'sitemap.xml', 'llms.txt']) {
  const path = `${root}dist/${file}`
  await writeFile(path, (await readFile(path, 'utf8')).replaceAll('%VITE_SITE_URL%', siteUrl))
}
if (html.includes('%VITE_SITE_URL%')) throw new Error('Segnaposto %VITE_SITE_URL% rimasto in dist/index.html')

console.log('Prerender completato:', Math.round(html.length / 1024), 'KB')
