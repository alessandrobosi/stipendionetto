import { StrictMode } from 'react'
import { renderToString } from 'react-dom/server'
import App from './App'
import { FAQ } from './content/faq'
import { TUTTE_LE_PAGINE, datiNetto, datiRal, jsonLdPagina, metaPagina as metaPaginaIt, pathRal, pathNetto, RAL_PAGINE, NETTO_PAGINE, type Pagina } from './lib/pagine'
import { ANNI, ANNO } from './lib/stipendio'
import { PATH_CLASSIFICA, PATH_CSV, pathCsv, RAL_CLASSIFICA, classifica, csvClassifica, rispostaClassifica } from './lib/classifica'
import { STATO_2027 } from './lib/guide'
import { formatEuro, formatNumero, impostaLocale } from './lib/format'
import { NETTO_INDICIZZATI, RAL_INDICIZZATE } from './lib/indicizzate'
import { TESTI } from './i18n'
import { PAGINE_EN, jsonLdPaginaEn, metaPaginaEn } from './lib/pagineEn'
import { LINGUE, LINGUE_ESTERE, infoLingua, type Lingua } from './i18n/lingue'

export { DATA_CONTENUTI } from './lib/sito'
export { indicizzata } from './lib/indicizzate'
export { TUTTE_LE_PAGINE, LINGUE, LINGUE_ESTERE, PAGINE_EN, STATO_2027, PATH_CSV, pathCsv, ANNI, csvClassifica }

const json = (o: object) => JSON.stringify(o).replace(/</g, '\\u003c')
const italiano = () => impostaLocale('it-IT')

export function metaPagina(p: Pagina) {
  italiano()
  return metaPaginaIt(p)
}

/** Usato solo in build per generare l'HTML statico (prerender) di ogni pagina. */
export function render(pagina: Pagina, lingua: Lingua = 'it'): string {
  impostaLocale(infoLingua(lingua).locale)
  const html = renderToString(
    <StrictMode>
      <App pagina={pagina} lingua={lingua} />
    </StrictMode>,
  )
  italiano()
  return html
}

export function jsonLd(pagina: Pagina, siteUrl: string, dateModified: string): string[] {
  italiano()
  return jsonLdPagina(pagina, siteUrl, FAQ, dateModified).map(json)
}

/** Meta e dati strutturati di una pagina per RAL (o dell'indice) in inglese, nella stessa forma di metaHomeEstera */
export function metaPaginaInglese(p: Pagina, siteUrl: string, dateModified: string) {
  impostaLocale('en-GB')
  const m = metaPaginaEn(p)
  const titolo = m.title.replace(/ \| StipendioNetto$/, '')
  const meta = {
    path: m.path,
    pathIt: m.pathIt,
    htmlLang: 'en',
    ogLocale: 'en_GB',
    title: m.title,
    description: m.description,
    ogTitle: titolo,
    ogDescription: m.description,
    ogImageAlt: TESTI.en.meta.ogImageAlt(ANNO),
    jsonLd: jsonLdPaginaEn(p, siteUrl, dateModified).map(json),
  }
  italiano()
  return meta
}

/** Meta e dati strutturati della home tradotta (en, es, de) */
export function metaHomeEstera(lingua: Lingua, siteUrl: string, dateModified: string) {
  const info = infoLingua(lingua)
  impostaLocale(info.locale)
  const t = TESTI[lingua]
  const url = siteUrl + info.home
  const title = t.meta.title(ANNO)
  const faq = t.faq.lista()
  const ld = [
    {
      '@context': 'https://schema.org',
      '@type': 'WebApplication',
      name: 'StipendioNetto',
      alternateName: t.meta.appName(ANNO),
      url,
      applicationCategory: 'FinanceApplication',
      operatingSystem: 'Web',
      inLanguage: info.locale,
      description: t.meta.appDescription(ANNO),
      offers: { '@type': 'Offer', price: '0', priceCurrency: 'EUR' },
    },
    {
      '@context': 'https://schema.org',
      '@type': 'FAQPage',
      mainEntity: faq.map((f) => ({ '@type': 'Question', name: f.domanda, acceptedAnswer: { '@type': 'Answer', text: f.risposta } })),
    },
    {
      '@context': 'https://schema.org',
      '@type': 'WebPage',
      '@id': url,
      url,
      name: title.replace(/ \| StipendioNetto$/, ''),
      description: t.meta.description(ANNO),
      inLanguage: info.locale,
      isPartOf: { '@type': 'WebSite', name: 'StipendioNetto', url: siteUrl + '/' },
      dateModified,
      publisher: { '@type': 'Organization', name: 'StipendioNetto', url: siteUrl + '/' },
    },
  ]
  const meta = {
    path: info.home,
    htmlLang: lingua,
    ogLocale: info.ogLocale,
    title,
    description: t.meta.description(ANNO),
    ogTitle: t.meta.ogTitle(ANNO),
    ogDescription: t.meta.ogDescription(ANNO),
    ogImageAlt: t.meta.ogImageAlt(ANNO),
    jsonLd: ld.map(json),
  }
  italiano()
  return meta
}

/** Tabelle in testo semplice per llms.txt */
export function tabelleLlms(siteUrl: string): string {
  italiano()
  const ral = RAL_PAGINE.map((r) => {
    const d = datiRal(r)
    return `| ${RAL_INDICIZZATE.includes(r) ? `[${formatNumero(r)} €](${siteUrl}${pathRal(r)})` : `${formatNumero(r)} €`} | ${formatEuro(d.mensile13)} | ${formatEuro(d.mensile14)} | ${formatEuro(d.r13.nettoAnnuo)} |`
  })
  const netto = NETTO_PAGINE.map((n) => {
    const d = datiNetto(n)
    return `| ${NETTO_INDICIZZATI.includes(n) ? `[${formatNumero(n)} €](${siteUrl}${pathNetto(n)})` : `${formatNumero(n)} €`} | ${formatEuro(d.ral13)} | ${formatEuro(d.ral14)} |`
  })
  const regioni = classifica(RAL_CLASSIFICA).map((x) => `| ${x.posto} | ${x.nome} | ${formatEuro(x.annuo)} | ${formatEuro(x.mensile13)} | ${formatEuro(x.addizionale)} |`)
  return [
    `## Classifica del netto per regione ${ANNO} (RAL ${formatNumero(RAL_CLASSIFICA)} €)`,
    '',
    `${rispostaClassifica()} Pagina: ${siteUrl}${PATH_CLASSIFICA} Dati completi in CSV: ${siteUrl}${PATH_CSV}`,
    '',
    '| Posizione | Regione | Netto annuo | Netto mensile (13 mensilità) | Addizionale regionale |',
    '|---|---|---|---|---|',
    ...regioni,
    '',
    `## Stipendio netto ${ANNO} per RAL`,
    '',
    'Ipotesi: dipendente a tempo indeterminato, Lombardia, addizionale comunale 0,8%, nessun familiare a carico. Le righe con il link hanno una pagina con il calcolo passo passo e il netto in tutte le regioni.',
    '',
    '| RAL | Netto mensile (13 mensilità) | Netto mensile (14 mensilità) | Netto annuo |',
    '|---|---|---|---|',
    ...ral,
    '',
    `## RAL necessaria per un netto mensile (${ANNO})`,
    '',
    '| Netto mensile | RAL su 13 mensilità | RAL su 14 mensilità |',
    '|---|---|---|',
    ...netto,
  ].join('\n')
}
