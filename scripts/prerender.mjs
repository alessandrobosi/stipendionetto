// Genera l'HTML statico di ogni pagina (home, pagine per RAL e per netto, indici),
// con title, description, canonical, Open Graph e dati strutturati propri, più sitemap.xml e llms.txt.
import { mkdir, readFile, rm, writeFile } from 'node:fs/promises'
import { dirname } from 'node:path'
import { fileURLToPath, pathToFileURL } from 'node:url'
import { loadEnv } from 'vite'

const root = fileURLToPath(new URL('..', import.meta.url))
const dist = `${root}dist`
const ssrEntry = pathToFileURL(`${root}dist-ssr/entry-server.js`).href

const siteUrl = loadEnv('production', root, 'VITE_').VITE_SITE_URL?.replace(/\/+$/, '')
if (!siteUrl) throw new Error('VITE_SITE_URL non definita (vedi .env)')
const oggi = new Date().toISOString().slice(0, 10)

const { render, jsonLd, metaPagina, metaHomeEstera, tabelleLlms, TUTTE_LE_PAGINE, LINGUE, LINGUE_ESTERE } = await import(ssrEntry)
const template = await readFile(`${dist}/index.html`, 'utf8')
if (!template.includes('<div id="root"></div>')) throw new Error('Segnaposto #root non trovato in dist/index.html')

const esc = (s) => s.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;')

/** Sostituisce il contenuto di un tag nel template, verificando che esista */
function sostituisci(html, regex, valore) {
  if (!regex.test(html)) throw new Error(`Tag non trovato nel template: ${regex}`)
  return html.replace(regex, valore)
}

/** hreflang tra le home nelle varie lingue (le pagine per RAL e per netto esistono solo in italiano) */
const hreflang = [
  ...LINGUE.map((l) => `<link rel="alternate" hreflang="${l.codice}" href="${siteUrl}${l.home}" />`),
  `<link rel="alternate" hreflang="x-default" href="${siteUrl}/" />`,
]

function pagina(p, { noindex = false } = {}) {
  const m = metaPagina(p)
  const url = siteUrl + m.path
  let html = template
  html = sostituisci(html, /<title>[^<]*<\/title>/, `<title>${esc(m.title)}</title>`)
  html = sostituisci(html, /<meta name="description" content="[^"]*" \/>/, `<meta name="description" content="${esc(m.description)}" />`)
  html = sostituisci(html, /<link rel="canonical" href="[^"]*" \/>/, `<link rel="canonical" href="${url}" />`)
  html = sostituisci(html, /<meta property="og:url" content="[^"]*" \/>/, `<meta property="og:url" content="${url}" />`)
  if (p.tipo !== 'home') {
    const titolo = esc(m.title.replace(/ \| StipendioNetto$/, ''))
    html = sostituisci(html, /<meta property="og:title" content="[^"]*" \/>/, `<meta property="og:title" content="${titolo}" />`)
    html = sostituisci(html, /<meta name="twitter:title" content="[^"]*" \/>/, `<meta name="twitter:title" content="${titolo}" />`)
    html = sostituisci(html, /<meta property="og:description" content="[^"]*" \/>/, `<meta property="og:description" content="${esc(m.description)}" />`)
    html = sostituisci(html, /<meta name="twitter:description" content="[^"]*" \/>/, `<meta name="twitter:description" content="${esc(m.description)}" />`)
  }
  const extra = [
    noindex ? '<meta name="robots" content="noindex" />' : '<meta name="robots" content="index, follow, max-snippet:-1, max-image-preview:large" />',
    `<meta property="article:modified_time" content="${oggi}" />`,
    ...(p.tipo === 'home' && !noindex ? hreflang : []),
    ...jsonLd(p, siteUrl, oggi).map((j) => `<script type="application/ld+json">${j}</script>`),
  ]
  html = html.replace('</head>', `    ${extra.join('\n    ')}\n  </head>`)
  html = html.replace('<div id="root"></div>', `<div id="root">${render(p)}</div>`)
  if (html.includes('%VITE_SITE_URL%')) throw new Error(`Segnaposto %VITE_SITE_URL% rimasto in ${m.path}`)
  return { m, html }
}

/** Home tradotta: stesso template, con lingua, meta e dati strutturati della lingua */
function paginaEstera(lingua) {
  const m = metaHomeEstera(lingua.codice, siteUrl, oggi)
  const url = siteUrl + m.path
  let html = template
  html = sostituisci(html, /<html lang="it">/, `<html lang="${m.htmlLang}">`)
  html = sostituisci(html, /<title>[^<]*<\/title>/, `<title>${esc(m.title)}</title>`)
  html = sostituisci(html, /<meta name="description" content="[^"]*" \/>/, `<meta name="description" content="${esc(m.description)}" />`)
  html = sostituisci(html, /<link rel="canonical" href="[^"]*" \/>/, `<link rel="canonical" href="${url}" />`)
  html = sostituisci(html, /<meta property="og:url" content="[^"]*" \/>/, `<meta property="og:url" content="${url}" />`)
  html = sostituisci(html, /<meta property="og:locale" content="[^"]*" \/>/, `<meta property="og:locale" content="${m.ogLocale}" />`)
  html = sostituisci(html, /<meta property="og:title" content="[^"]*" \/>/, `<meta property="og:title" content="${esc(m.ogTitle)}" />`)
  html = sostituisci(html, /<meta name="twitter:title" content="[^"]*" \/>/, `<meta name="twitter:title" content="${esc(m.ogTitle)}" />`)
  html = sostituisci(html, /<meta property="og:description" content="[^"]*" \/>/, `<meta property="og:description" content="${esc(m.ogDescription)}" />`)
  html = sostituisci(html, /<meta name="twitter:description" content="[^"]*" \/>/, `<meta name="twitter:description" content="${esc(m.ogDescription)}" />`)
  html = sostituisci(html, /<meta property="og:image:alt" content="[^"]*" \/>/, `<meta property="og:image:alt" content="${esc(m.ogImageAlt)}" />`)
  // Il WebApplication in italiano del template viene sostituito da quello tradotto
  html = sostituisci(html, /\s*<script type="application\/ld\+json">[\s\S]*?<\/script>/, '')
  const extra = [
    '<meta name="robots" content="index, follow, max-snippet:-1, max-image-preview:large" />',
    `<meta property="article:modified_time" content="${oggi}" />`,
    ...LINGUE.filter((l) => l.codice !== lingua.codice).map((l) => `<meta property="og:locale:alternate" content="${l.ogLocale}" />`),
    ...hreflang,
    ...m.jsonLd.map((j) => `<script type="application/ld+json">${j}</script>`),
  ]
  html = html.replace('</head>', `    ${extra.join('\n    ')}\n  </head>`)
  html = html.replace('<div id="root"></div>', `<div id="root">${render({ tipo: 'home' }, lingua.codice)}</div>`)
  if (html.includes('%VITE_SITE_URL%')) throw new Error(`Segnaposto %VITE_SITE_URL% rimasto in ${m.path}`)
  return { m, html }
}

/** /  → index.html, /stipendio-netto/ → stipendio-netto/index.html, /stipendio-netto/45000 → stipendio-netto/45000.html */
const fileDi = (path) => (path.endsWith('/') ? `${dist}${path}index.html` : `${dist}${path}.html`)

const urls = []
let kb = 0
for (const p of TUTTE_LE_PAGINE) {
  const { m, html } = pagina(p)
  const file = fileDi(m.path)
  await mkdir(dirname(file), { recursive: true })
  await writeFile(file, html)
  urls.push(m.path)
  kb += html.length / 1024
}
for (const l of LINGUE_ESTERE) {
  const { m, html } = paginaEstera(l)
  const file = fileDi(m.path)
  await mkdir(dirname(file), { recursive: true })
  await writeFile(file, html)
  urls.push(m.path)
  kb += html.length / 1024
}
// 404 vera (altrimenti Cloudflare Pages serve la home con 200 per ogni percorso sconosciuto)
const { html: nf } = pagina({ tipo: 'home' }, { noindex: true })
await writeFile(`${dist}/404.html`, nf.replace(/<title>[^<]*<\/title>/, '<title>Pagina non trovata | StipendioNetto</title>').replace(/<link rel="canonical"[^>]*>/, ''))

await rm(`${root}dist-ssr`, { recursive: true, force: true })

// sitemap.xml generata da tutte le pagine
const priorita = (u) => (u === '/' ? '1.0' : u.endsWith('/') ? '0.9' : '0.8')
const home = new Set(LINGUE.map((l) => l.home))
const alternate = [
  ...LINGUE.map((l) => `    <xhtml:link rel="alternate" hreflang="${l.codice}" href="${siteUrl}${l.home}" />`),
  `    <xhtml:link rel="alternate" hreflang="x-default" href="${siteUrl}/" />`,
].join('\n')
const sitemap = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">
${urls.map((u) => `  <url>\n    <loc>${siteUrl}${u}</loc>\n${home.has(u) ? alternate + '\n' : ''}    <lastmod>${oggi}</lastmod>\n    <changefreq>monthly</changefreq>\n    <priority>${priorita(u)}</priority>\n  </url>`).join('\n')}
</urlset>
`
await writeFile(`${dist}/sitemap.xml`, sitemap)

// I file di public/ vengono copiati così come sono: sostituiamo qui i segnaposto.
for (const file of ['robots.txt', 'llms.txt']) {
  const path = `${dist}/${file}`
  let txt = (await readFile(path, 'utf8')).replaceAll('%VITE_SITE_URL%', siteUrl)
  txt = txt.replace('%TABELLE%', tabelleLlms(siteUrl)).replace('%AGGIORNATO%', oggi)
  if (/%[A-Z_]+%/.test(txt)) throw new Error(`Segnaposto rimasto in ${file}`)
  await writeFile(path, txt)
}

console.log(`Prerender completato: ${urls.length} pagine, ${Math.round(kb / 1024)} MB in totale`)
