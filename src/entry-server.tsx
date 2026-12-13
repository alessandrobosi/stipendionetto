import { StrictMode } from 'react'
import { renderToString } from 'react-dom/server'
import App from './App'
import { FAQ } from './content/faq'
import { TUTTE_LE_PAGINE, datiNetto, datiRal, jsonLdPagina, metaPagina, pathRal, pathNetto, RAL_PAGINE, NETTO_PAGINE, type Pagina } from './lib/pagine'
import { ANNO } from './lib/stipendio'
import { formatEuro, formatNumero } from './lib/format'

export { TUTTE_LE_PAGINE, metaPagina }

/** Usato solo in build per generare l'HTML statico (prerender) di ogni pagina. */
export function render(pagina: Pagina): string {
  return renderToString(
    <StrictMode>
      <App pagina={pagina} />
    </StrictMode>,
  )
}

export function jsonLd(pagina: Pagina, siteUrl: string, dateModified: string): string[] {
  return jsonLdPagina(pagina, siteUrl, FAQ, dateModified).map((o) => JSON.stringify(o).replace(/</g, '\\u003c'))
}

/** Tabelle in testo semplice per llms.txt */
export function tabelleLlms(siteUrl: string): string {
  const ral = RAL_PAGINE.map((r) => {
    const d = datiRal(r)
    return `| [${formatNumero(r)} €](${siteUrl}${pathRal(r)}) | ${formatEuro(d.mensile13)} | ${formatEuro(d.mensile14)} | ${formatEuro(d.r13.nettoAnnuo)} |`
  })
  const netto = NETTO_PAGINE.map((n) => {
    const d = datiNetto(n)
    return `| [${formatNumero(n)} €](${siteUrl}${pathNetto(n)}) | ${formatEuro(d.ral13)} | ${formatEuro(d.ral14)} |`
  })
  return [
    `## Stipendio netto ${ANNO} per RAL`,
    '',
    'Ipotesi: dipendente a tempo indeterminato, Lombardia, addizionale comunale 0,8%, nessun familiare a carico. Ogni riga ha una pagina con il calcolo passo passo e il netto in tutte le regioni.',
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
