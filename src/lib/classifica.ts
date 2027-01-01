/**
 * Classifica del netto a parità di RAL, regione per regione (/stipendio-netto-per-regione/ e versione inglese),
 * e pagina su metodo e fonti (/metodo/). Qui dati e testi; i componenti sono in PagineRiferimento.tsx.
 * Tutte le cifre arrivano dal motore di calcolo.
 */
import { formatEuro, formatNumero } from './format'
import { DATA_CONTENUTI } from './sito'
import { REGIONI, REGIONI_ORDINATE, addizionaleRegionale } from './regioni'
import { ANNO, type Anno, DEFAULT_INPUT, calcolaStipendio } from './stipendio'

export const PATH_CLASSIFICA = '/stipendio-netto-per-regione/'
export const PATH_EN_CLASSIFICA = '/en/net-salary-by-region/'
export const PATH_METODO = '/metodo/'
export const pathCsv = (anno: Anno) => `/dati/stipendio-netto-per-regione-${anno}.csv`
export const PATH_CSV = pathCsv(ANNO)

/**
 * Ultima verifica delle tabelle regionali sulle fonti ufficiali (l'IRPEF 2027 è stata letta nella L. 242/2026 il 1/1/2027). Si cambia a mano, solo dopo averle rilette davvero:
 * non è la data di build.
 */
export const verificaIt = '25 dicembre 2026'
export const verificaEn = '25 December 2026'

/** RAL della classifica principale e colonne della tabella completa */
export const RAL_CLASSIFICA = 35_000
export const RAL_COLONNE = [25_000, 30_000, 35_000, 40_000, 50_000, 60_000, 80_000]
/** RAL presenti nel file CSV */
export const RAL_CSV = [20_000, 25_000, 28_000, 30_000, 35_000, 40_000, 45_000, 50_000, 60_000, 70_000, 80_000, 100_000]

export interface Posto {
  /** Posizione, uguale per le regioni con lo stesso netto */
  posto: number
  id: string
  nome: string
  addizionale: number
  annuo: number
  mensile13: number
  /** Netto annuo in più rispetto all'ultima */
  suUltima: number
}

export function classifica(ral: number, anno: Anno = ANNO): Posto[] {
  const righe = REGIONI_ORDINATE.map(({ id, nome }) => {
    const r = calcolaStipendio({ ...DEFAULT_INPUT, ral, regione: id, anno })
    return { id, nome, addizionale: r.addizionaleRegionale, annuo: r.nettoAnnuo, mensile13: r.nettoMensile }
  }).sort((a, b) => b.annuo - a.annuo || a.nome.localeCompare(b.nome, 'it'))
  const ultimo = righe[righe.length - 1].annuo
  return righe.map((r) => ({
    ...r,
    posto: 1 + righe.filter((x) => x.annuo > r.annuo + 0.005).length,
    suUltima: r.annuo - ultimo,
  }))
}

export interface Scalino {
  id: string
  nome: string
  /** Reddito imponibile oltre il quale l'addizionale salta */
  imponibile: number
  /** RAL corrispondente */
  ral: number
  /** Addizionale in più pagata appena si supera la soglia */
  perdita: number
}

/** RAL che corrisponde a un imponibile (l'imponibile cresce sempre con la RAL) */
function ralDaImponibile(imponibile: number): number {
  let lo = 0
  let hi = 1_000_000
  for (let i = 0; i < 50; i++) {
    const mid = (lo + hi) / 2
    if (calcolaStipendio({ ...DEFAULT_INPUT, ral: mid }).imponibile < imponibile) lo = mid
    else hi = mid
  }
  return hi
}

/** Soglie in cui un euro lordo in più fa perdere un'esenzione, un'aliquota ridotta o una detrazione */
export function scalini(): Scalino[] {
  const out: Scalino[] = []
  for (const { id, nome } of REGIONI_ORDINATE)
    for (const imponibile of [15_000, 28_000, 30_000, 50_000, 90_000]) {
      const perdita = addizionaleRegionale(imponibile + 0.01, REGIONI[id]) - addizionaleRegionale(imponibile, REGIONI[id])
      if (perdita > 1) out.push({ id, nome, imponibile, ral: ralDaImponibile(imponibile), perdita })
    }
  return out.sort((a, b) => b.perdita - a.perdita)
}

interface Faq {
  domanda: string
  risposta: string
}

/** I numeri chiave della classifica, usati nei testi in italiano e in inglese */
export function sintesi(ral = RAL_CLASSIFICA) {
  const c = classifica(ral)
  const prima = c[0]
  const ultima = c[c.length - 1]
  /** Regioni con la sola aliquota base dell'1,23% e nessuna detrazione a questa RAL */
  const base = c.filter((x) => Math.abs(x.annuo - c.find((y) => y.id === 'veneto')!.annuo) < 0.01)
  return { c, prima, ultima, base, divario: prima.annuo - ultima.annuo, divarioBase: base[0].annuo - ultima.annuo }
}

export function rispostaClassifica(): string {
  const { prima, ultima, divario } = sintesi()
  return `Nel ${ANNO}, con la stessa RAL di ${formatNumero(RAL_CLASSIFICA)} euro, il netto più alto è a ${prima.nome.replace(' (P.A.)', '')} (${formatEuro(prima.annuo)} all'anno) e il più basso nel ${ultima.nome} (${formatEuro(ultima.annuo)}): ${formatEuro(divario)} di differenza ogni anno, dovuti solo all'addizionale regionale IRPEF.`
}

export function faqClassifica(): Faq[] {
  const { base, ultima, divarioBase } = sintesi()
  const s30 = sintesi(30_000)
  const s50 = sintesi(50_000)
  const [primo] = scalini().filter((x) => x.id === 'trento')
  return [
    {
      domanda: 'In quale regione lo stipendio netto è più alto?',
      risposta: `${rispostaClassifica()} Dopo Bolzano vengono, a pari merito, ${base.map((x) => x.nome).join(', ')}, dove a questa RAL si paga la sola aliquota base dell'1,23%: ${formatEuro(divarioBase)} in più all'anno rispetto al ${ultima.nome}.`,
    },
    {
      domanda: 'La classifica cambia con la RAL?',
      risposta: `Sì. Con 30.000 euro di RAL l'ultima è la ${s30.ultima.nome} e la differenza con la prima è di ${formatEuro(s30.divario)} all'anno; con 50.000 euro l'ultima è il ${s50.ultima.nome} e la differenza sale a ${formatEuro(s50.divario)}. Cambia perché ogni regione ha scaglioni, esenzioni e detrazioni proprie.`,
    },
    {
      domanda: 'Perché lo stesso lordo dà un netto diverso da regione a regione?',
      risposta:
        "IRPEF e contributi INPS sono uguali in tutta Italia. Cambia l'addizionale regionale IRPEF, che ogni regione fissa partendo da un'aliquota base dell'1,23%. Conta il domicilio fiscale del lavoratore al 1° gennaio, non la sede dell'azienda. Cambia anche l'addizionale comunale, che qui teniamo fissa allo 0,8% per isolare l'effetto della regione.",
    },
    {
      domanda: 'Un aumento può far scendere il netto?',
      risposta: `In alcune regioni sì, vicino a una soglia. In Trentino chi supera ${formatNumero(primo.imponibile)} euro di imponibile (circa ${formatNumero(Math.round(primo.ral / 100) * 100)} euro di RAL) perde l'esenzione e paga di colpo ${formatEuro(primo.perdita)} di addizionale all'anno. Salti simili ci sono anche in altre regioni: sono nella tabella degli scalini.`,
    },
  ]
}

export function metaClassifica() {
  const { prima, ultima, divario } = sintesi()
  return {
    path: PATH_CLASSIFICA,
    title: `Stipendio netto per regione ${ANNO}: la classifica a parità di RAL | StipendioNetto`,
    description: `Stessa RAL, netto diverso: con ${formatNumero(RAL_CLASSIFICA)} euro tra ${prima.nome.replace(' (P.A.)', '')} e ${ultima.nome} ballano ${formatEuro(divario)} all'anno. Classifica ${ANNO} delle 21 regioni e province autonome, con dati scaricabili.`,
    h1: `Stipendio netto per regione: la classifica ${ANNO}`,
    breadcrumb: [
      { nome: 'Home', path: '/' },
      { nome: 'Netto per regione', path: PATH_CLASSIFICA },
    ],
  }
}

/** Dati strutturati Dataset: aiuta motori di ricerca e AI a riconoscere la tabella come dato citabile */
export function datasetClassifica(siteUrl: string, lingua: 'it' | 'en') {
  const it = lingua === 'it'
  return {
    '@context': 'https://schema.org',
    '@type': 'Dataset',
    name: it ? `Stipendio netto per regione a parità di RAL, Italia ${ANNO}` : `Net salary by Italian region at equal gross salary, ${ANNO}`,
    description: it
      ? `Netto annuo e mensile e addizionale regionale IRPEF nelle 21 regioni e province autonome italiane, per ${RAL_CSV.length} livelli di RAL da ${formatNumero(RAL_CSV[0])} a ${formatNumero(RAL_CSV[RAL_CSV.length - 1])} euro.`
      : `Annual and monthly net pay and regional income tax surcharge in the 21 Italian regions and autonomous provinces, for ${RAL_CSV.length} gross salary levels.`,
    url: siteUrl + (it ? PATH_CLASSIFICA : PATH_EN_CLASSIFICA),
    inLanguage: it ? 'it-IT' : 'en',
    temporalCoverage: String(ANNO),
    spatialCoverage: { '@type': 'Country', name: it ? 'Italia' : 'Italy' },
    dateModified: DATA_CONTENUTI,
    isAccessibleForFree: true,
    creator: { '@type': 'Organization', name: 'StipendioNetto', url: siteUrl + '/' },
    distribution: { '@type': 'DataDownload', encodingFormat: 'text/csv', contentUrl: siteUrl + PATH_CSV },
  }
}

/** CSV con separatore ; e virgola decimale, come lo apre Excel in italiano */
export function csvClassifica(anno: Anno = ANNO): string {
  const n = (x: number) => x.toFixed(2).replace('.', ',')
  const righe = RAL_CSV.flatMap((ral) =>
    classifica(ral, anno).map((x) => [ral, x.posto, x.nome, n(x.addizionale), n(x.annuo), n(x.mensile13), n(x.annuo / 14)].join(';')),
  )
  return ['ral;posizione;regione;addizionale_regionale;netto_annuo;netto_mensile_13;netto_mensile_14', ...righe].join('\r\n') + '\r\n'
}

/* ---------- Metodo e fonti ---------- */

export const RAL_ESEMPIO = 35_000

export interface Fonte {
  voce: string
  regola: string
  fonte: string
  url: string
}

const LEGGE_242 = 'https://www.dottrinalavoro.it/wp-content/uploads/2026/12/242-2026_Legge_Bilancio_2027.pdf'
const CIRC_4E = 'https://www.agenziaentrate.gov.it/portale/documents/20143/8410823/Circolare+lavoro+dipendente+LB2025+DD+IRPEF+n.+4+del+16+maggio+2025.pdf/36979eaa-9fc5-a4ec-a7aa-136497c53f91'
const CIRC_INPS = 'https://www.inps.it/content/dam/inps-site/it/scorporati/circolari-e-messaggi/2026/01/Circolare_15151/Allegati/16546_Circolare-numero-6-del-30-01-2026.pdf'
const ISTRUZIONI_730 = 'https://www.agenziaentrate.gov.it/portale/documents/20143/9764684/730_2026_istruzioni_+agg+28+05+2026.pdf/0965387c-8738-287a-9378-1d038b997833?t=1779979758734'
const MEF = 'https://www1.finanze.gov.it/finanze2/dipartimentopolitichefiscali/fiscalitalocale/addregirpef/addregirpef.php?reg=10&anno=2026'

export const FONTI: Fonte[] = [
  { voce: 'IRPEF', regola: '23% fino a 28.000 €, 33% da 28.000 a 55.000 €, 43% oltre (nel 2026 il limite era 50.000 €)', fonte: 'Legge 242/2026, art. 1 comma 29', url: LEGGE_242 },
  { voce: 'Contributi INPS', regola: '9,19% a carico del dipendente (5,84% apprendisti), più 1% oltre 56.224 € (soglia 2026, in attesa di quella 2027)', fonte: 'Circolare INPS 6/2026', url: CIRC_INPS },
  { voce: 'Detrazione per lavoro dipendente', regola: '1.955 € fino a 15.000 €; da 3.100 a 1.910 € tra 15.000 e 28.000 €; poi scende fino a zero a 50.000 €. In più 65 € tra 25.000 e 35.000 €', fonte: 'Art. 13 TUIR, circolare Agenzia Entrate 4/E 2025', url: CIRC_4E },
  { voce: 'Taglio del cuneo fiscale', regola: 'Somma esente del 7,1%, 5,3% o 4,8% fino a 20.000 €; detrazione di 1.000 € fino a 32.000 €, che si azzera a 40.000 €', fonte: 'Legge 207/2024, circolare Agenzia Entrate 4/E 2025', url: CIRC_4E },
  { voce: 'Trattamento integrativo', regola: 'Fino a 1.200 € l’anno per redditi fino a 15.000 €, in parte tra 15.000 e 28.000 €', fonte: 'DL 3/2020, istruzioni 730/2026', url: ISTRUZIONI_730 },
  { voce: 'Addizionali regionali', regola: 'Aliquote, esenzioni e detrazioni generali di ogni regione e provincia autonoma. Valori 2026, in attesa delle tabelle 2027', fonte: 'Dipartimento delle Finanze, tabelle 2026', url: MEF },
]

export const LIMITI = [
  'Addizionale comunale: usiamo lo 0,8% di partenza, ma ogni comune decide la sua. Nel calcolatore la puoi cambiare.',
  'Detrazioni regionali per figli o disabilità, previste per esempio in Campania, Piemonte, Puglia, Sardegna, Trento e Bolzano: non sono calcolate.',
  'Momento del pagamento: le addizionali di un anno vengono trattenute in busta paga soprattutto nell’anno successivo. Noi le attribuiamo all’anno a cui si riferiscono.',
  'Altri redditi, spese detraibili, conguagli e trattenute sindacali o previdenziali del contratto: non sono considerati.',
  'Massimale contributivo di 122.295 € per chi ha iniziato a versare dal 1996: non è applicato, quindi oltre quella cifra i contributi possono risultare più alti del reale.',
  'Contributi del settore pubblico o di fondi speciali: possono essere diversi dal 9,19%.',
]

export const PASSI = [
  'Dalla RAL togliamo i contributi INPS a carico del dipendente: il risultato è l’imponibile fiscale.',
  'Sull’imponibile calcoliamo l’IRPEF lorda per scaglioni.',
  'Togliamo la detrazione per lavoro dipendente, quella del cuneo fiscale e quelle per familiari a carico: resta l’IRPEF netta.',
  'Aggiungiamo le addizionali regionale e comunale, dovute solo se l’IRPEF netta è maggiore di zero.',
  'Sommiamo eventuali bonus (trattamento integrativo e somma esente del cuneo) e dividiamo il netto annuo per le mensilità.',
]

export function faqMetodo(): Faq[] {
  return [
    {
      domanda: 'Quanto è preciso il calcolo?',
      risposta:
        'Per un dipendente privato con un solo reddito il risultato segue le stesse regole della busta paga. Resta una stima: la busta paga reale cambia con addizionale comunale, contratto collettivo, conguagli e altri redditi.',
    },
    {
      domanda: 'Quando sono state verificate le aliquote?',
      risposta: `Gli scaglioni IRPEF 2027 il 1° gennaio 2027, sulla legge 242/2026. Le tabelle regionali il ${verificaIt}: abbiamo riletto quelle 2026 del Dipartimento delle Finanze per tutte le 21 regioni e province autonome e la circolare INPS 6/2026 per la soglia dell'1%. I valori 2027 di soglia e addizionali non sono ancora usciti: li inseriremo appena pubblicati. Nel corso del 2026 Molise e Puglia hanno cambiato aliquote, e il calcolatore usa quelle aggiornate.`,
    },
    {
      domanda: 'Posso citare o riprendere i dati?',
      risposta: 'Sì, anche in articoli e tabelle, indicando StipendioNetto come fonte con un link alla pagina da cui li prendi.',
    },
  ]
}

export function metaMetodo() {
  return {
    path: PATH_METODO,
    title: `Metodo e fonti del calcolo dello stipendio netto ${ANNO} | StipendioNetto`,
    description: `Come calcoliamo lo stipendio netto ${ANNO}: formula passo passo, fonti ufficiali (leggi, INPS, Dipartimento delle Finanze), data dell'ultima verifica e limiti.`,
    h1: 'Come calcoliamo lo stipendio netto',
    breadcrumb: [
      { nome: 'Home', path: '/' },
      { nome: 'Metodo e fonti', path: PATH_METODO },
    ],
  }
}
