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

const { render, jsonLd, metaPagina, metaHomeEstera, metaPaginaInglese, tabelleLlms, TUTTE_LE_PAGINE, PAGINE_EN, LINGUE, LINGUE_ESTERE, STATO_2027, PATH_CSV, pathCsv, ANNI, csvClassifica, DATA_CONTENUTI, indicizzata } = await import(ssrEntry)
/** Data dell'ultimo cambiamento dei contenuti, non della build (vedi src/lib/sito.ts) */
const oggi = DATA_CONTENUTI
const template = await readFile(`${dist}/index.html`, 'utf8')
if (!template.includes('<div id="root"></div>')) throw new Error('Segnaposto #root non trovato in dist/index.html')

const esc = (s) => s.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;')

/** Sostituisce il contenuto di un tag nel template, verificando che esista */
function sostituisci(html, regex, valore) {
  if (!regex.test(html)) throw new Error(`Tag non trovato nel template: ${regex}`)
  return html.replace(regex, valore)
}

/**
 * Gruppi di pagine equivalenti nelle varie lingue, per hreflang (HTML e sitemap):
 * le quattro home, e ogni pagina per RAL (più l'indice) in italiano e inglese. x-default = italiano.
 */
const metaEn = PAGINE_EN.map((p) => ({ p, m: metaPaginaInglese(p, siteUrl, oggi) }))
const gruppi = new Map()
const aggiungiGruppo = (voci) => voci.forEach(([, path]) => gruppi.set(path, voci))
aggiungiGruppo(LINGUE.map((l) => [l.codice, l.home]))
// hreflang solo tra pagine indicizzabili in entrambe le lingue
for (const { p, m } of metaEn) if (indicizzata(p) && indicizzata(p, 'en')) aggiungiGruppo([['it', m.pathIt], ['en', m.path]])
const alternati = (path) => {
  const g = gruppi.get(path)
  return g ? [...g, ['x-default', g[0][1]]] : []
}
const hreflang = (path) => alternati(path).map(([c, u]) => `<link rel="alternate" hreflang="${c}" href="${siteUrl}${u}" />`)

const NOINDEX = '<meta name="robots" content="noindex, follow" />'

function pagina(p, { noindex = !indicizzata(p) } = {}) {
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
    noindex ? NOINDEX : '<meta name="robots" content="index, follow, max-snippet:-1, max-image-preview:large" />',
    `<meta property="article:modified_time" content="${oggi}" />`,
    ...(noindex ? [] : hreflang(m.path)),
    ...jsonLd(p, siteUrl, oggi).map((j) => `<script type="application/ld+json">${j}</script>`),
  ]
  html = html.replace('</head>', `    ${extra.join('\n    ')}\n  </head>`)
  html = html.replace('<div id="root"></div>', `<div id="root">${render(p)}</div>`)
  if (html.includes('%VITE_SITE_URL%')) throw new Error(`Segnaposto %VITE_SITE_URL% rimasto in ${m.path}`)
  return { m, html }
}

/** Pagina tradotta (home en/es/de o pagina per RAL in inglese): stesso template, con lingua, meta e dati strutturati della lingua */
function paginaEstera(lingua, p, m) {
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
    indicizzata(p, lingua) ? '<meta name="robots" content="index, follow, max-snippet:-1, max-image-preview:large" />' : NOINDEX,
    `<meta property="article:modified_time" content="${oggi}" />`,
    ...LINGUE.filter((l) => l.codice !== lingua && alternati(m.path).some(([c]) => c === l.codice)).map((l) => `<meta property="og:locale:alternate" content="${l.ogLocale}" />`),
    ...hreflang(m.path),
    ...m.jsonLd.map((j) => `<script type="application/ld+json">${j}</script>`),
  ]
  html = html.replace('</head>', `    ${extra.join('\n    ')}\n  </head>`)
  html = html.replace('<div id="root"></div>', `<div id="root">${render(p, lingua)}</div>`)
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
  if (indicizzata(p)) urls.push(m.path)
  kb += html.length / 1024
}
const tradotte = [
  ...LINGUE_ESTERE.map((l) => ({ lingua: l.codice, p: { tipo: 'home' }, m: metaHomeEstera(l.codice, siteUrl, oggi) })),
  ...metaEn.map(({ p, m }) => ({ lingua: 'en', p, m })),
]
for (const { lingua, p, m: meta } of tradotte) {
  const { m, html } = paginaEstera(lingua, p, meta)
  const file = fileDi(m.path)
  await mkdir(dirname(file), { recursive: true })
  await writeFile(file, html)
  if (indicizzata(p, lingua)) urls.push(m.path)
  kb += html.length / 1024
}
// Dati scaricabili della classifica per regione (BOM: Excel riconosce gli accenti)
await mkdir(dirname(`${dist}${PATH_CSV}`), { recursive: true })
// Un file per anno: i link al CSV 2026 già in giro continuano a funzionare
for (const anno of ANNI) await writeFile(`${dist}${pathCsv(anno)}`, '\uFEFF' + csvClassifica(anno))

// 404 vera (altrimenti Cloudflare Pages serve la home con 200 per ogni percorso sconosciuto)
const { html: nf } = pagina({ tipo: 'home' }, { noindex: true })
await writeFile(`${dist}/404.html`, nf.replace(/<title>[^<]*<\/title>/, '<title>Pagina non trovata | StipendioNetto</title>').replace(/<link rel="canonical"[^>]*>/, ''))

await rm(`${root}dist-ssr`, { recursive: true, force: true })

// sitemap.xml generata da tutte le pagine
const priorita = (u) => (u === '/' ? '1.0' : u.endsWith('/') ? '0.9' : '0.8')
const alternateXml = (u) => alternati(u).map(([c, x]) => `    <xhtml:link rel="alternate" hreflang="${c}" href="${siteUrl}${x}" />\n`).join('')
const sitemap = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">
${urls.map((u) => `  <url>\n    <loc>${siteUrl}${u}</loc>\n${alternateXml(u)}    <lastmod>${oggi}</lastmod>\n    <changefreq>monthly</changefreq>\n    <priority>${priorita(u)}</priority>\n  </url>`).join('\n')}
</urlset>
`
await writeFile(`${dist}/sitemap.xml`, sitemap)

// I file di public/ vengono copiati così come sono: sostituiamo qui i segnaposto.
for (const file of ['robots.txt', 'llms.txt']) {
  const path = `${dist}/${file}`
  let txt = (await readFile(path, 'utf8')).replaceAll('%VITE_SITE_URL%', siteUrl)
  txt = txt.replace('%TABELLE%', tabelleLlms(siteUrl)).replace('%AGGIORNATO%', oggi).replace('%STATO_2027%', STATO_2027)
  if (/%[A-Z_]+%/.test(txt)) throw new Error(`Segnaposto rimasto in ${file}`)
  await writeFile(path, txt)
}

console.log(`Prerender completato: ${TUTTE_LE_PAGINE.length + tradotte.length} pagine (${urls.length} in sitemap), ${Math.round(kb / 1024)} MB in totale`)
