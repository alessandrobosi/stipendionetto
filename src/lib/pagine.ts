/**
 * Pagine statiche del sito (prerenderizzate in build): home, una pagina per ogni RAL,
 * una per ogni netto mensile desiderato e due indici.
 * I testi con le cifre sono calcolati dal motore, così restano coerenti col calcolatore.
 */
import { REGIONI_ORDINATE } from './regioni'
import { ANNO, DEFAULT_INPUT, calcolaStipendio, ralDaNettoMensile, type RisultatoStipendio } from './stipendio'
import { formatEuro, formatNumero, formatPercent } from './format'
import { DATA_VERIFICA, PATH_CLASSIFICA, PATH_METODO, datasetClassifica, faqClassifica, faqMetodo, metaClassifica, metaMetodo } from './classifica'
import { faqBuonoStipendio } from './contestoRal'
import { PAGINE_GUIDA, faqGuida, metaGuida, paginaGuidaDaPath, pathPaginaGuida, type Faq, type PaginaGuida } from './guide'

import { PROFILI } from './sito'

export type { Faq }

export type Pagina =
  | { tipo: 'home' }
  | { tipo: 'ral'; ral: number }
  | { tipo: 'netto'; netto: number }
  | { tipo: 'indice-ral' }
  | { tipo: 'indice-netto' }
  | { tipo: 'classifica' }
  | { tipo: 'metodo' }
  | PaginaGuida

const range = (da: number, a: number, passo: number) => Array.from({ length: Math.floor((a - da) / passo) + 1 }, (_, i) => da + i * passo)

/** RAL con pagina dedicata: ogni 1.000 € da 10.000 a 100.000, poi ogni 5.000 € fino a 200.000 */
export const RAL_PAGINE = [...range(10_000, 100_000, 1_000), ...range(105_000, 200_000, 5_000)]
/** Netti mensili con pagina dedicata: ogni 100 € da 1.000 a 5.000 */
export const NETTO_PAGINE = range(1_000, 5_000, 100)

/** RAL più cercate, linkate da home e footer */
export const RAL_POPOLARI = [20_000, 25_000, 28_000, 30_000, 32_000, 35_000, 38_000, 40_000, 45_000, 50_000, 55_000, 60_000, 70_000, 80_000, 100_000]
export const NETTO_POPOLARI = [1_200, 1_500, 1_800, 2_000, 2_200, 2_500, 3_000, 3_500, 4_000]

export const pathRal = (ral: number) => `/stipendio-netto/${ral}`
export const pathNetto = (netto: number) => `/ral-per-netto/${netto}`
export const PATH_INDICE_RAL = '/stipendio-netto/'
export const PATH_INDICE_NETTO = '/ral-per-netto/'

export function pathPagina(p: Pagina): string {
  switch (p.tipo) {
    case 'home':
      return '/'
    case 'ral':
      return pathRal(p.ral)
    case 'netto':
      return pathNetto(p.netto)
    case 'indice-ral':
      return PATH_INDICE_RAL
    case 'indice-netto':
      return PATH_INDICE_NETTO
    case 'classifica':
      return PATH_CLASSIFICA
    case 'metodo':
      return PATH_METODO
    default:
      return pathPaginaGuida(p)
  }
}

/** Riconosce la pagina dal percorso (usato dal client per idratare la pagina giusta). */
export function paginaDaPath(pathname: string): Pagina {
  const p = pathname.replace(/(\/index)?\.html$/, '').replace(/\/+$/, '') || '/'
  if (p + '/' === PATH_INDICE_RAL) return { tipo: 'indice-ral' }
  if (p + '/' === PATH_INDICE_NETTO) return { tipo: 'indice-netto' }
  if (p + '/' === PATH_CLASSIFICA) return { tipo: 'classifica' }
  if (p + '/' === PATH_METODO) return { tipo: 'metodo' }
  const r = /^\/stipendio-netto\/(\d+)$/.exec(p)
  if (r && RAL_PAGINE.includes(Number(r[1]))) return { tipo: 'ral', ral: Number(r[1]) }
  const n = /^\/ral-per-netto\/(\d+)$/.exec(p)
  if (n && NETTO_PAGINE.includes(Number(n[1]))) return { tipo: 'netto', netto: Number(n[1]) }
  return paginaGuidaDaPath(p) ?? { tipo: 'home' }
}

export const TUTTE_LE_PAGINE: Pagina[] = [
  { tipo: 'home' },
  { tipo: 'classifica' },
  { tipo: 'metodo' },
  { tipo: 'indice-ral' },
  ...RAL_PAGINE.map((ral): Pagina => ({ tipo: 'ral', ral })),
  { tipo: 'indice-netto' },
  ...NETTO_PAGINE.map((netto): Pagina => ({ tipo: 'netto', netto })),
  ...PAGINE_GUIDA,
]

/** Ipotesi standard dei numeri nelle pagine statiche */
export const IPOTESI = `dipendente a tempo indeterminato, residenza in Lombardia, addizionale comunale 0,8%, nessun familiare a carico`

export const calcola = (ral: number, mensilita = 13) => calcolaStipendio({ ...DEFAULT_INPUT, ral, mensilita })

export interface DatiRal {
  ral: number
  r13: RisultatoStipendio
  mensile12: number
  mensile13: number
  mensile14: number
  /** Netto mensile su 13 mensilità per ogni regione, ordinato dal più alto */
  regioni: { id: string; nome: string; mensile13: number; mensile14: number; annuo: number }[]
  min: DatiRal['regioni'][number]
  max: DatiRal['regioni'][number]
  aliquotaMedia: number
  aliquotaMarginale: number
  trattenute: number
}

const cacheRal = new Map<number, DatiRal>()

export function datiRal(ral: number): DatiRal {
  const c = cacheRal.get(ral)
  if (c) return c
  const r13 = calcola(ral, 13)
  const regioni = REGIONI_ORDINATE.map(({ id, nome }) => {
    const x = calcolaStipendio({ ...DEFAULT_INPUT, ral, regione: id })
    return { id, nome, mensile13: x.nettoMensile, mensile14: x.nettoAnnuo / 14, annuo: x.nettoAnnuo }
  }).sort((a, b) => b.annuo - a.annuo)
  // Aliquota marginale effettiva: quanto netto resta di 1.000 € lordi in più
  const piu = calcola(ral + 1_000)
  const dati: DatiRal = {
    ral,
    r13,
    mensile12: r13.nettoAnnuo / 12,
    mensile13: r13.nettoAnnuo / 13,
    mensile14: r13.nettoAnnuo / 14,
    regioni,
    min: regioni[regioni.length - 1],
    max: regioni[0],
    aliquotaMedia: ((ral - r13.nettoAnnuo) / ral) * 100,
    aliquotaMarginale: ((1_000 - (piu.nettoAnnuo - r13.nettoAnnuo)) / 1_000) * 100,
    trattenute: ral - r13.nettoAnnuo,
  }
  cacheRal.set(ral, dati)
  return dati
}

export interface DatiNetto {
  netto: number
  ral13: number
  ral14: number
  ral12: number
  r13: RisultatoStipendio
}

export function datiNetto(netto: number): DatiNetto {
  const base = (m: number) => {
    const { ral: _ral, ...resto } = { ...DEFAULT_INPUT, mensilita: m }
    void _ral
    return resto
  }
  const ral13 = ralDaNettoMensile(netto, base(13))
  return {
    netto,
    ral13,
    ral14: ralDaNettoMensile(netto, base(14)),
    ral12: ralDaNettoMensile(netto, base(12)),
    r13: calcola(ral13),
  }
}

/** RAL in testo, es. "45.000 euro" */
export const euroTesto = (n: number) => `${formatNumero(Math.round(n))} euro`

/** Risposta diretta in una frase, pensata per essere citata (snippet e motori generativi). */
export function rispostaRal(d: DatiRal): string {
  return `Con una RAL di ${euroTesto(d.ral)} lo stipendio netto nel ${ANNO} è di circa ${formatEuro(d.mensile13)} al mese su 13 mensilità oppure ${formatEuro(d.mensile14)} al mese su 14 mensilità, pari a ${formatEuro(d.r13.nettoAnnuo)} netti all'anno.`
}

export function faqRal(d: DatiRal): Faq[] {
  const k = formatNumero(d.ral)
  const prossima = RAL_PAGINE.find((x) => x > d.ral)
  const faq: Faq[] = [
    {
      domanda: `Quanto è lo stipendio netto mensile con una RAL di ${k} euro?`,
      risposta: `${rispostaRal(d)} La stima vale per un ${IPOTESI}. A seconda della regione il netto su 13 mensilità va da ${formatEuro(d.min.mensile13)} (${d.min.nome}) a ${formatEuro(d.max.mensile13)} (${d.max.nome}).`,
    },
    faqBuonoStipendio(d),
    {
      domanda: `Quanto si prende netto al mese con ${k} euro lordi su 14 mensilità?`,
      risposta: `Su 14 mensilità il netto è di circa ${formatEuro(d.mensile14)} al mese: il netto annuo resta ${formatEuro(d.r13.nettoAnnuo)}, ma è diviso in 14 buste paga, con la tredicesima a dicembre e la quattordicesima di solito a giugno o luglio. Su 12 mensilità sarebbero circa ${formatEuro(d.mensile12)} al mese.`,
    },
    {
      domanda: `Quante tasse si pagano su una RAL di ${k} euro?`,
      risposta: `Su ${euroTesto(d.ral)} lordi le trattenute sono circa ${formatEuro(d.trattenute)} all'anno (${formatPercent(d.aliquotaMedia)} della RAL): ${formatEuro(d.r13.contributiInps)} di contributi INPS, ${formatEuro(d.r13.irpefNetta)} di IRPEF netta e ${formatEuro(d.r13.addizionaleRegionale + d.r13.addizionaleComunale)} di addizionali regionale e comunale${d.r13.trattamentoIntegrativo + d.r13.bonusCuneo > 0 ? `, al netto di ${formatEuro(d.r13.trattamentoIntegrativo + d.r13.bonusCuneo)} di bonus in busta paga` : ''}.`,
    },
    {
      domanda: `Quanto resta netto di un aumento sopra i ${k} euro di RAL?`,
      risposta: `Intorno a questa RAL, di ogni 1.000 euro lordi di aumento restano in tasca circa ${formatEuro(1_000 - d.aliquotaMarginale * 10)} netti all'anno: l'aliquota marginale effettiva tra contributi, IRPEF e addizionali è del ${formatPercent(d.aliquotaMarginale)}.${prossima ? ` Con una RAL di ${euroTesto(prossima)} il netto sale a ${formatEuro(datiRal(prossima).mensile13)} al mese su 13 mensilità.` : ''}`,
    },
  ]
  return faq
}

export function rispostaNetto(d: DatiNetto): string {
  return `Per avere ${formatEuro(d.netto)} netti al mese nel ${ANNO} serve una RAL di circa ${formatEuro(d.ral13)} su 13 mensilità, oppure ${formatEuro(d.ral14)} su 14 mensilità.`
}

export function faqNetto(d: DatiNetto): Faq[] {
  const k = formatNumero(d.netto)
  return [
    {
      domanda: `Che RAL serve per guadagnare ${k} euro netti al mese?`,
      risposta: `${rispostaNetto(d)} La stima vale per un ${IPOTESI}. Su 12 mensilità servirebbero circa ${formatEuro(d.ral12)} lordi all'anno.`,
    },
    {
      domanda: `${k} euro netti al mese quanti sono lordi all'anno?`,
      risposta: `${formatEuro(d.netto)} netti per 13 mensilità sono ${formatEuro(d.netto * 13)} netti all'anno, che corrispondono a circa ${formatEuro(d.ral13)} lordi: la differenza di ${formatEuro(d.ral13 - d.netto * 13)} sono contributi INPS, IRPEF e addizionali.`,
    },
    {
      domanda: `Che RAL chiedere al colloquio per ${k} euro netti?`,
      risposta: `Chiedi almeno ${formatEuro(Math.ceil(d.ral13 / 500) * 500)} di RAL se il contratto prevede 13 mensilità, o ${formatEuro(Math.ceil(d.ral14 / 500) * 500)} se ne prevede 14 (in quel caso ogni busta paga normale sarà più bassa, ma ricevi due mensilità extra). Arrotonda per eccesso: addizionali comunali più alte o conguagli possono togliere qualche decina di euro al mese.`,
    },
  ]
}

export interface Meta {
  path: string
  title: string
  description: string
  h1: string
  breadcrumb: { nome: string; path: string }[]
}

export function metaPagina(p: Pagina): Meta {
  const home = { nome: 'Home', path: '/' }
  switch (p.tipo) {
    case 'classifica':
      return metaClassifica()
    case 'metodo':
      return metaMetodo()
    case 'home':
      return {
        path: '/',
        title: `Calcolo stipendio netto ${ANNO === 2026 ? '2026 e 2027' : ANNO}: da lordo a netto | StipendioNetto`,
        description: `Calcola lo stipendio netto ${ANNO} dalla RAL: IRPEF, contributi INPS, addizionali regionali, detrazioni e cuneo fiscale aggiornati. Gratis, senza pubblicità.`,
        h1: '',
        breadcrumb: [home],
      }
    case 'ral': {
      const d = datiRal(p.ral)
      const k = formatNumero(p.ral)
      return {
        path: pathRal(p.ral),
        title: `RAL ${k} € netto mensile ${ANNO}: ${formatEuro(d.mensile13)} al mese | StipendioNetto`,
        description: `Con ${k} euro di RAL nel ${ANNO} il netto è ${formatEuro(d.mensile13)} al mese su 13 mensilità (${formatEuro(d.mensile14)} su 14). Calcolo con IRPEF, INPS, addizionali e tabella per regione.`,
        h1: `Stipendio netto con RAL di ${k} euro (${ANNO})`,
        breadcrumb: [home, { nome: 'Stipendio netto per RAL', path: PATH_INDICE_RAL }, { nome: `RAL ${k} €`, path: pathRal(p.ral) }],
      }
    }
    case 'netto': {
      const d = datiNetto(p.netto)
      const k = formatNumero(p.netto)
      return {
        path: pathNetto(p.netto),
        title: `${k} € netti al mese: che RAL serve nel ${ANNO}? | StipendioNetto`,
        description: `Per ${k} euro netti al mese nel ${ANNO} serve una RAL di circa ${formatEuro(d.ral13)} su 13 mensilità (${formatEuro(d.ral14)} su 14). Calcolo netto → lordo con IRPEF, INPS e addizionali.`,
        h1: `Che RAL serve per ${k} euro netti al mese (${ANNO})`,
        breadcrumb: [home, { nome: 'RAL per netto mensile', path: PATH_INDICE_NETTO }, { nome: `${k} € netti`, path: pathNetto(p.netto) }],
      }
    }
    case 'indice-ral':
      return {
        path: PATH_INDICE_RAL,
        title: `Tabella stipendio netto ${ANNO} per RAL, da 10.000 a 200.000 € | StipendioNetto`,
        description: `Quanto si prende netto al mese con ogni RAL nel ${ANNO}: tabella completa da 10.000 a 200.000 euro su 13 e 14 mensilità, con IRPEF, INPS e addizionali aggiornate.`,
        h1: `Stipendio netto ${ANNO} per ogni RAL`,
        breadcrumb: [home, { nome: 'Stipendio netto per RAL', path: PATH_INDICE_RAL }],
      }
    case 'indice-netto':
      return {
        path: PATH_INDICE_NETTO,
        title: `Da netto a lordo ${ANNO}: che RAL serve per ogni stipendio netto | StipendioNetto`,
        description: `Che RAL serve per 1.500, 2.000, 2.500 o 3.000 euro netti al mese nel ${ANNO}? Tabella netto → lordo da 1.000 a 5.000 euro su 13 e 14 mensilità.`,
        h1: `Che RAL serve per ogni netto mensile (${ANNO})`,
        breadcrumb: [home, { nome: 'RAL per netto mensile', path: PATH_INDICE_NETTO }],
      }
    default:
      return metaGuida(p)
  }
}

/** Domande frequenti mostrate nella pagina (e nei dati strutturati FAQPage) */
function faqPagina(p: Pagina, faqHome: Faq[]): Faq[] {
  switch (p.tipo) {
    case 'home':
      return faqHome
    case 'ral':
      return faqRal(datiRal(p.ral))
    case 'netto':
      return faqNetto(datiNetto(p.netto))
    case 'classifica':
      return faqClassifica()
    case 'metodo':
      return faqMetodo()
    case 'indice-ral':
    case 'indice-netto':
      return []
    default:
      return faqGuida(p)
  }
}

/** Dati strutturati schema.org specifici della pagina (oltre al WebApplication della home). */
export function jsonLdPagina(p: Pagina, siteUrl: string, faqHome: Faq[], dateModified: string): object[] {
  const m = metaPagina(p)
  const url = siteUrl + (m.path === '/' ? '/' : m.path)
  const out: object[] = []
  const faq = faqPagina(p, faqHome)
  if (faq.length)
    out.push({
      '@context': 'https://schema.org',
      '@type': 'FAQPage',
      mainEntity: faq.map((f) => ({ '@type': 'Question', name: f.domanda, acceptedAnswer: { '@type': 'Answer', text: f.risposta } })),
    })
  if (m.breadcrumb.length > 1)
    out.push({
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: m.breadcrumb.map((b, i) => ({ '@type': 'ListItem', position: i + 1, name: b.nome, item: siteUrl + b.path })),
    })
  if (p.tipo === 'home')
    out.push({
      '@context': 'https://schema.org',
      '@type': 'WebSite',
      '@id': `${siteUrl}/#website`,
      name: 'StipendioNetto',
      alternateName: ['Netto in busta', 'nettoinbusta.com'],
      url: siteUrl + '/',
      inLanguage: ['it-IT', 'en', 'es', 'de'],
      publisher: { '@type': 'Organization', name: 'StipendioNetto', url: siteUrl + '/', sameAs: PROFILI },
    })
  if (p.tipo === 'classifica') out.push(datasetClassifica(siteUrl, 'it'))
  out.push({
    '@context': 'https://schema.org',
    '@type': 'WebPage',
    '@id': url,
    url,
    name: m.title.replace(/ \| StipendioNetto$/, ''),
    description: m.description,
    inLanguage: 'it-IT',
    isPartOf: { '@type': 'WebSite', name: 'StipendioNetto', url: siteUrl + '/' },
    dateModified: p.tipo === 'metodo' || p.tipo === 'classifica' ? DATA_VERIFICA : dateModified,
    publisher: { '@type': 'Organization', name: 'StipendioNetto', url: siteUrl + '/' },
  })
  return out
}
