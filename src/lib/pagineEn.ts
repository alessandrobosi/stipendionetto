/**
 * Pagine per RAL in inglese (/en/net-salary/{RAL} e indice /en/net-salary/), per expat che cercano
 * "net salary 45000 Italy". Stessi numeri delle pagine italiane (datiRal), testi e meta in inglese.
 */
import { ANNO } from './stipendio'
import { formatEuro, formatPercent } from './format'
import { PATH_CLASSIFICA, PATH_EN_CLASSIFICA, RAL_CLASSIFICA, datasetClassifica, sintesi } from './classifica'
import { faqBuonoStipendioEn } from './contestoRal'
import { PATH_INDICE_RAL, RAL_PAGINE, datiRal, pathRal, type DatiRal, type Faq, type Pagina } from './pagine'

export const PATH_EN_HOME = '/en/'
export const PATH_EN_INDICE_RAL = '/en/net-salary/'
export const pathRalEn = (ral: number) => `/en/net-salary/${ral}`

/** Pagine inglesi oltre alla home */
export const PAGINE_EN: Pagina[] = [{ tipo: 'indice-ral' }, { tipo: 'classifica' }, ...RAL_PAGINE.map((ral): Pagina => ({ tipo: 'ral', ral }))]

/** Riconosce la pagina inglese dal percorso (home per tutto ciò che non è una pagina RAL) */
export function paginaEnDaPath(pathname: string): Pagina {
  const p = pathname.replace(/(\/index)?\.html$/, '').replace(/\/+$/, '')
  if (p + '/' === PATH_EN_INDICE_RAL) return { tipo: 'indice-ral' }
  if (p + '/' === PATH_EN_CLASSIFICA) return { tipo: 'classifica' }
  const r = /^\/en\/net-salary\/(\d+)$/.exec(p)
  if (r && RAL_PAGINE.includes(Number(r[1]))) return { tipo: 'ral', ral: Number(r[1]) }
  return { tipo: 'home' }
}

/** Nomi inglesi delle regioni, dove esistono (gli altri restano uguali) */
const REGIONI_EN: Record<string, string> = {
  bolzano: 'South Tyrol (Bolzano)',
  lombardia: 'Lombardy',
  piemonte: 'Piedmont',
  puglia: 'Apulia',
  sardegna: 'Sardinia',
  sicilia: 'Sicily',
  toscana: 'Tuscany',
  trento: 'Trentino (Trento)',
  valledaosta: 'Aosta Valley',
}
export const nomeRegioneEn = (id: string, nome: string) => REGIONI_EN[id] ?? nome

export const IPOTESI_EN = 'an employee on a permanent contract, tax resident in Lombardy (Milan area), with a 0.8% municipal surcharge and no dependents'
export const AGGIORNATO_EN = `December ${ANNO}`

export const euroK = (n: number) => formatEuro(Math.round(n))

export function rispostaRalEn(d: DatiRal): string {
  return `On a gross annual salary (RAL) of ${euroK(d.ral)} in Italy, net pay in ${ANNO} is about ${formatEuro(d.mensile13)} per month over 13 payments, or ${formatEuro(d.mensile14)} per month over 14 payments: ${formatEuro(d.r13.nettoAnnuo)} net per year.`
}

export function faqRalEn(d: DatiRal): Faq[] {
  const k = euroK(d.ral)
  const prossima = RAL_PAGINE.find((x) => x > d.ral)
  const min = nomeRegioneEn(d.min.id, d.min.nome)
  const max = nomeRegioneEn(d.max.id, d.max.nome)
  return [
    {
      domanda: `What is the monthly net salary on ${k} gross in Italy?`,
      risposta: `${rispostaRalEn(d)} The estimate is for ${IPOTESI_EN}. Depending on the region, monthly net pay over 13 payments ranges from ${formatEuro(d.min.mensile13)} (${min}) to ${formatEuro(d.max.mensile13)} (${max}).`,
    },
    faqBuonoStipendioEn(d),
    {
      domanda: `How much is ${k} gross per month over 14 payments?`,
      risposta: `Over 14 payments it is about ${formatEuro(d.mensile14)} net per month. The annual net stays ${formatEuro(d.r13.nettoAnnuo)}, but it is split into 14 payslips, with the 13th month salary (tredicesima) in December and the 14th (quattordicesima) usually in June or July. Over 12 payments it would be about ${formatEuro(d.mensile12)} per month.`,
    },
    {
      domanda: `How much tax do you pay on ${k} gross in Italy?`,
      risposta: `On ${k} gross, deductions are about ${formatEuro(d.trattenute)} per year (${formatPercent(d.aliquotaMedia)} of gross): ${formatEuro(d.r13.contributiInps)} of INPS social security contributions, ${formatEuro(d.r13.irpefNetta)} of net IRPEF income tax and ${formatEuro(d.r13.addizionaleRegionale + d.r13.addizionaleComunale)} of regional and municipal surcharges${d.r13.trattamentoIntegrativo + d.r13.bonusCuneo > 0 ? `, minus ${formatEuro(d.r13.trattamentoIntegrativo + d.r13.bonusCuneo)} of bonuses paid on the payslip` : ''}.`,
    },
    {
      domanda: `How much of a raise above ${k} do you keep?`,
      risposta: `Around this salary, for every €1,000 of gross raise you keep about ${formatEuro(1_000 - d.aliquotaMarginale * 10)} net per year: the effective marginal rate across contributions, IRPEF and surcharges is ${formatPercent(d.aliquotaMarginale)}.${prossima ? ` On ${euroK(prossima)} gross, net pay rises to ${formatEuro(datiRal(prossima).mensile13)} per month over 13 payments.` : ''}`,
    },
    {
      domanda: 'Does this apply to foreigners working in Italy?',
      risposta:
        'Yes, if you are an employee and tax resident in Italy: Italian tax rules are the same whatever your nationality. If you qualify for the impatriati regime for people moving to Italy, part of your income is tax-exempt and your net pay will be higher than shown here.',
    },
  ]
}

export interface MetaEn {
  path: string
  /** Percorso della pagina italiana equivalente (hreflang) */
  pathIt: string
  title: string
  description: string
  h1: string
  breadcrumb: { nome: string; path: string }[]
}

export function metaPaginaEn(p: Pagina): MetaEn {
  const home = { nome: 'Home', path: PATH_EN_HOME }
  const indice = { nome: 'Net salary by gross', path: PATH_EN_INDICE_RAL }
  if (p.tipo === 'ral') {
    const d = datiRal(p.ral)
    const k = euroK(p.ral)
    return {
      path: pathRalEn(p.ral),
      pathIt: pathRal(p.ral),
      title: `${k} gross salary in Italy: ${formatEuro(d.mensile13)} net per month (${ANNO}) | StipendioNetto`,
      description: `On ${k} gross a year (RAL) in Italy in ${ANNO} you take home ${formatEuro(d.mensile13)} net per month over 13 payments (${formatEuro(d.mensile14)} over 14). Step-by-step with IRPEF, INPS, surcharges and a table by region.`,
      h1: `Net salary in Italy on ${k} gross (${ANNO})`,
      breadcrumb: [home, indice, { nome: `${k} gross`, path: pathRalEn(p.ral) }],
    }
  }
  if (p.tipo === 'indice-ral')
    return {
      path: PATH_EN_INDICE_RAL,
      pathIt: PATH_INDICE_RAL,
      title: `Italy net salary table ${ANNO}: gross to net from €10,000 to €200,000 | StipendioNetto`,
      description: `Monthly take-home pay in Italy for every gross salary (RAL) from €10,000 to €200,000 in ${ANNO}, over 13 and 14 payments, with Italian income tax, INPS and surcharges.`,
      h1: `Italy net salary ${ANNO} for every gross salary`,
      breadcrumb: [home, indice],
    }
  if (p.tipo === 'classifica') {
    const { prima, ultima, divario } = sintesi()
    return {
      path: PATH_EN_CLASSIFICA,
      pathIt: PATH_CLASSIFICA,
      title: `Net salary by region in Italy ${ANNO}: ranking on the same gross pay | StipendioNetto`,
      description: `Same gross salary, different take-home pay: on ${euroK(RAL_CLASSIFICA)} the gap between ${nomeRegioneEn(prima.id, prima.nome)} and ${nomeRegioneEn(ultima.id, ultima.nome)} is ${formatEuro(divario)} a year. ${ANNO} ranking of all 21 Italian regions and autonomous provinces.`,
      h1: `Net salary by region in Italy: the ${ANNO} ranking`,
      breadcrumb: [home, { nome: 'Net salary by region', path: PATH_EN_CLASSIFICA }],
    }
  }
  throw new Error(`Pagina inglese non prevista: ${p.tipo}`)
}

export function rispostaClassificaEn(): string {
  const { prima, ultima, divario } = sintesi()
  return `In ${ANNO}, on the same gross salary of ${euroK(RAL_CLASSIFICA)}, take-home pay is highest in ${nomeRegioneEn(prima.id, prima.nome)} (${formatEuro(prima.annuo)} a year) and lowest in ${nomeRegioneEn(ultima.id, ultima.nome)} (${formatEuro(ultima.annuo)}): a gap of ${formatEuro(divario)} every year, caused only by the regional income tax surcharge.`
}

export function faqClassificaEn(): Faq[] {
  const s30 = sintesi(30_000)
  const s50 = sintesi(50_000)
  return [
    { domanda: 'Which Italian region has the highest net salary?', risposta: rispostaClassificaEn() },
    {
      domanda: 'Does the ranking change with salary?',
      risposta: `Yes. On €30,000 gross the lowest net is in ${nomeRegioneEn(s30.ultima.id, s30.ultima.nome)} and the gap with the top is ${formatEuro(s30.divario)} a year; on €50,000 the lowest is in ${nomeRegioneEn(s50.ultima.id, s50.ultima.nome)} and the gap grows to ${formatEuro(s50.divario)}. Each region sets its own brackets, exemptions and credits.`,
    },
    {
      domanda: 'Why does net pay depend on the region in Italy?',
      risposta:
        'National income tax (IRPEF) and INPS contributions are the same everywhere. The regional surcharge (addizionale regionale) is not: every region sets its own, starting from a 1.23% base rate. What counts is where you have your tax domicile on 1 January, not where your employer is based.',
    },
  ]
}

export function jsonLdPaginaEn(p: Pagina, siteUrl: string, dateModified: string): object[] {
  const m = metaPaginaEn(p)
  const url = siteUrl + m.path
  const out: object[] = []
  if (p.tipo === 'classifica') out.push(datasetClassifica(siteUrl, 'en'))
  if (p.tipo === 'ral' || p.tipo === 'classifica')
    out.push({
      '@context': 'https://schema.org',
      '@type': 'FAQPage',
      mainEntity: (p.tipo === 'ral' ? faqRalEn(datiRal(p.ral)) : faqClassificaEn()).map((f) => ({ '@type': 'Question', name: f.domanda, acceptedAnswer: { '@type': 'Answer', text: f.risposta } })),
    })
  out.push({
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: m.breadcrumb.map((b, i) => ({ '@type': 'ListItem', position: i + 1, name: b.nome, item: siteUrl + b.path })),
  })
  out.push({
    '@context': 'https://schema.org',
    '@type': 'WebPage',
    '@id': url,
    url,
    name: m.title.replace(/ \| StipendioNetto$/, ''),
    description: m.description,
    inLanguage: 'en-GB',
    isPartOf: { '@type': 'WebSite', name: 'StipendioNetto', url: siteUrl + '/' },
    dateModified,
    publisher: { '@type': 'Organization', name: 'StipendioNetto', url: siteUrl + '/' },
  })
  return out
}
