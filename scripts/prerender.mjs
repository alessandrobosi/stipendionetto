// Inserisce in dist/index.html l'HTML della pagina e i dati strutturati delle FAQ.
import { readFile, rm, writeFile } from 'node:fs/promises'
import { fileURLToPath, pathToFileURL } from 'node:url'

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
console.log('Prerender completato:', Math.round(html.length / 1024), 'KB')
