/**
 * Pagina "stipendio netto 2027" e guide su domande precise (aumenti di RAL, cuneo tra 35.000 e 40.000 €, under 30).
 * Le cifre arrivano tutte dal motore di calcolo. Qui solo dati e testi; i componenti sono in PagineGuide.tsx.
 *
 * Fonti 2027: L. 242/2026 (GU 302 del 30/12/2026, S.O. 48), art. 1 c. 29 per l'IRPEF e c. 25 per i rinnovi; Camera, dossier "Legge di bilancio 2027", A.S. 2132 (art. 1 c. 29 per l'IRPEF);
 * D.M. 13/11/2026 (GU 274 del 24/11/2026) per la perequazione provvisoria del 3,2%.
 */
import { REGIONI_ORDINATE } from './regioni'
import { formatEuro, formatNumero, formatPercent } from './format'
import {
  ANNO,
  DEFAULT_INPUT,
  INPS,
  IRPEF_2026,
  LEGGE_2027_DEFINITIVA,
  calcolaStipendio,
  impostaProgressiva,
  type Anno,
  type RisultatoStipendio,
} from './stipendio'
import { faqApprendistato, faqLordoMensile, faqPartTime, lordoMensile, rispostaApprendistato, rispostaPartTime } from './guideContratti'

export interface Faq {
  domanda: string
  risposta: string
}

export const PATH_2027 = '/stipendio-netto-2027/'
export const PATH_GUIDE = '/guide/'

/** Aumenti lordi annui con una guida dedicata */
export const AUMENTI = [1_000, 1_500, 2_000, 2_500, 3_000, 4_000, 5_000, 10_000]
export const pathAumento = (importo: number) => `/guide/aumento-${importo}-euro-lordi-netto`

/** Coppie di RAL con una pagina di confronto (35.000 e 40.000 ha già la sua guida) */
export const CONFRONTI: [number, number][] = [
  [20_000, 25_000],
  [25_000, 30_000],
  [28_000, 30_000],
  [30_000, 35_000],
  [30_000, 40_000],
  [40_000, 45_000],
  [40_000, 50_000],
  [50_000, 60_000],
  [60_000, 70_000],
  [80_000, 100_000],
]
export const pathConfronto = (a: number, b: number) => `/guide/${a}-o-${b}-euro-ral-differenza-netto`

export type SlugContratti = 'da-lordo-a-netto-mensile' | 'stipendio-netto-apprendistato' | 'stipendio-netto-part-time'
export type SlugGuida = 'aumento-da-35000-a-40000-euro-netto' | 'irpef-under-30-2027' | '13-o-14-mensilita' | SlugContratti
export const GUIDE: SlugGuida[] = ['da-lordo-a-netto-mensile', 'stipendio-netto-apprendistato', 'stipendio-netto-part-time', 'aumento-da-35000-a-40000-euro-netto', '13-o-14-mensilita', 'irpef-under-30-2027']
export const pathGuida = (slug: SlugGuida) => `/guide/${slug}`

const calcola = (ral: number, anno: Anno = ANNO): RisultatoStipendio => calcolaStipendio({ ...DEFAULT_INPUT, ral, anno })

/** Le regole 2027 sono legge o ancora un testo in attesa del voto finale? */
export const STATO_2027 = LEGGE_2027_DEFINITIVA
  ? 'La legge di bilancio 2027 (L. 242/2026) è stata pubblicata in Gazzetta Ufficiale il 30 dicembre 2026. Le nuove regole valgono dal 1° gennaio 2027.'
  : 'La legge di bilancio 2027 è stata approvata dalla Camera il 22 dicembre 2026. Manca il voto finale del Senato, previsto per il 29 dicembre: fino ad allora i numeri 2027 sono provvisori.'

/* ---------- 2026 e 2027 a confronto ---------- */

export interface Confronto {
  ral: number
  r26: RisultatoStipendio
  r27: RisultatoStipendio
  /** Netto annuo in più nel 2027 */
  differenza: number
}

export function confronto2027(ral: number): Confronto {
  const r26 = calcola(ral, 2026)
  const r27 = calcola(ral, 2027)
  return { ral, r26, r27, differenza: r27.nettoAnnuo - r26.nettoAnnuo }
}

/** RAL che corrisponde a un certo imponibile fiscale (l'imponibile cresce sempre con la RAL) */
export function ralDaImponibile(imponibile: number): number {
  let lo = 0
  let hi = 1_000_000
  for (let i = 0; i < 50; i++) {
    const mid = (lo + hi) / 2
    if (calcola(mid).imponibile < imponibile) lo = mid
    else hi = mid
  }
  return hi
}

/** Da questa RAL in su il 2027 conviene, e da RAL_RISPARMIO_PIENO il vantaggio è di 500 € */
export const RAL_INIZIO_RISPARMIO = ralDaImponibile(50_000)
export const RAL_RISPARMIO_PIENO = ralDaImponibile(55_000)
/** RAL arrotondata ai 100 € per i testi */
export const circa = (n: number) => `${formatNumero(Math.round(n / 100) * 100)} euro`

export const RAL_CONFRONTO = [
  20_000, 25_000, 28_000, 30_000, 35_000, 40_000, 45_000, 50_000, 55_000, 56_000, 57_000, 58_000, 59_000, 60_000, 65_000, 70_000, 80_000, 90_000, 100_000,
]

/**
 * Effetto massimo della nuova soglia INPS 2027, se seguisse la perequazione provvisoria del 3,2%:
 * l'1% aggiuntivo si pagherebbe su una quota di retribuzione un po' più piccola.
 */
export const EFFETTO_MAX_SOGLIA_INPS = (INPS.sogliaAggiuntiva * 0.032 * INPS.aliquotaAggiuntiva) / 100

export const risposta2027 = () =>
  `Nel 2027 lo stipendio netto resta uguale al 2026 per chi ha una RAL fino a circa ${circa(RAL_INIZIO_RISPARMIO)}. Sopra questa cifra si paga meno IRPEF, fino a 500 euro in meno all'anno da circa ${circa(RAL_RISPARMIO_PIENO)} di RAL in su.`

/** Una frase per le pagine delle singole RAL */
export function frase2027(ral: number): string {
  const c = confronto2027(ral)
  const k = formatNumero(ral)
  if (c.differenza < 0.5)
    return `Con ${k} euro di RAL il netto 2027 è lo stesso del 2026: ${formatEuro(c.r27.nettoMensile)} al mese su 13 mensilità. Lo scaglione IRPEF che cambia riguarda solo i redditi imponibili sopra i 50.000 euro.`
  return `Con ${k} euro di RAL il netto 2027 sale a ${formatEuro(c.r27.nettoMensile)} al mese su 13 mensilità, ${formatEuro(c.differenza)} in più all'anno rispetto al 2026, perché l'aliquota IRPEF del 33% arriva fino a 55.000 euro di imponibile invece di 50.000.`
}

export function faq2027(): Faq[] {
  const c60 = confronto2027(60_000)
  const c30 = confronto2027(30_000)
  return [
    {
      domanda: 'Quali sono gli scaglioni IRPEF 2027?',
      risposta: `23% fino a 28.000 euro, 33% da 28.000 a 55.000 euro e 43% oltre 55.000 euro. Rispetto al 2026 cambia solo il limite del secondo scaglione, che passa da 50.000 a 55.000 euro. La misura vale per il solo 2027. ${STATO_2027}`,
    },
    {
      domanda: 'Lo stipendio netto aumenta nel 2027?',
      risposta: `Solo per chi ha una RAL sopra circa ${circa(RAL_INIZIO_RISPARMIO)}. Con 30.000 euro di RAL il netto resta ${formatEuro(c30.r27.nettoMensile)} al mese su 13 mensilità; con 60.000 euro passa da ${formatEuro(c60.r26.nettoMensile)} a ${formatEuro(c60.r27.nettoMensile)} al mese, cioè ${formatEuro(c60.differenza)} in più all'anno.`,
    },
    {
      domanda: 'Il taglio del cuneo fiscale resta nel 2027?',
      risposta:
        'Sì. È una misura strutturale (L. 207/2024) e la legge di bilancio 2027 non la cambia: somma non tassata per redditi fino a 20.000 euro e detrazione fino a 1.000 euro tra 20.000 e 40.000 euro. Anche le detrazioni per lavoro dipendente restano quelle del 2026.',
    },
    {
      domanda: 'I contributi INPS cambiano nel 2027?',
      risposta: `L'aliquota a carico del dipendente resta il 9,19% nella maggior parte dei casi. L'INPS pubblica di solito a inizio anno la soglia oltre cui si paga l'1% in più: nel 2026 è di 56.224 euro, quella 2027 non è ancora uscita e usiamo quella 2026. Se crescesse del 3,2% come le pensioni, chi la supera pagherebbe al massimo circa ${formatEuro(EFFETTO_MAX_SOGLIA_INPS)} di contributi in meno all'anno.`,
    },
    {
      domanda: 'Le addizionali regionali cambiano nel 2027?',
      risposta:
        'Possono cambiare: le Regioni hanno tempo fino al 15 febbraio 2027 per adeguare scaglioni e aliquote. Finché le tabelle 2027 non sono pubblicate dal Dipartimento delle Finanze, il calcolo usa quelle 2026.',
    },
    {
      domanda: 'Il 730 del 2027 usa i nuovi scaglioni?',
      risposta:
        'No. Il 730/2027 riguarda i redditi del 2026, quindi si calcola con gli scaglioni 2026 (33% fino a 50.000 euro). I nuovi scaglioni si applicano alle buste paga del 2027 e al 730 del 2028.',
    },
  ]
}

/* ---------- Guide sugli aumenti ---------- */

export interface RigaAumento {
  da: number
  a: number
  nettoAnno: number
  nettoMese13: number
  nettoMese14: number
  /** Quota dell'aumento lordo che resta in tasca, in % */
  resta: number
}

export function aumento(da: number, importo: number, anno: Anno = ANNO): RigaAumento {
  const nettoAnno = calcola(da + importo, anno).nettoAnnuo - calcola(da, anno).nettoAnnuo
  return { da, a: da + importo, nettoAnno, nettoMese13: nettoAnno / 13, nettoMese14: nettoAnno / 14, resta: (nettoAnno / importo) * 100 }
}

export const RAL_AUMENTO = [20_000, 22_000, 25_000, 28_000, 30_000, 32_000, 35_000, 38_000, 40_000, 45_000, 50_000, 55_000, 60_000, 70_000, 80_000, 100_000]

export function rispostaAumento(importo: number): string {
  const r = aumento(30_000, importo)
  const alto = aumento(35_000, importo)
  return `Un aumento di ${formatNumero(importo)} euro lordi all'anno vale circa ${formatEuro(r.nettoAnno)} netti all'anno, cioè ${formatEuro(r.nettoMese13)} al mese su 13 mensilità, se parti da 30.000 euro di RAL. Partendo da 35.000 euro ne restano ${formatEuro(alto.nettoAnno)}, ${formatEuro(alto.nettoMese13)} al mese.`
}

export function faqAumento(importo: number): Faq[] {
  const k = formatNumero(importo)
  const righe = RAL_AUMENTO.map((ral) => aumento(ral, importo))
  const max = righe.reduce((m, r) => (r.resta > m.resta ? r : m))
  const min = righe.reduce((m, r) => (r.resta < m.resta ? r : m))
  const r30 = aumento(30_000, importo)
  return [
    { domanda: `Aumento di ${k} euro lordi: quanto netto al mese?`, risposta: rispostaAumento(importo) },
    {
      domanda: `Perché di ${k} euro lordi ne arrivano molti meno?`,
      risposta: `Sull'aumento si pagano contributi INPS (9,19%), IRPEF con l'aliquota dello scaglione più alto che raggiungi (23%, 33% o 43%) e addizionali. In più, crescendo il reddito, calano le detrazioni. Nella nostra tabella resta in tasca dal ${formatPercent(min.resta)} (partendo da ${formatNumero(min.da)} euro) al ${formatPercent(max.resta)} (partendo da ${formatNumero(max.da)} euro).`,
    },
    {
      domanda: 'Con un aumento posso finire a guadagnare meno, cambiando scaglione?',
      risposta:
        'Non per via degli scaglioni: l\'aliquota più alta si paga solo sulla parte di reddito che supera il limite, non su tutto lo stipendio. Ci sono però bonus che calano o spariscono sopra certe soglie, come il trattamento integrativo oltre 15.000 euro di reddito: vicino a quelle soglie un piccolo aumento può rendere pochissimo.',
    },
    {
      domanda: 'E se l\'aumento viene dal rinnovo del contratto collettivo?',
      risposta:
        `Nel settore privato la legge di bilancio 2027 (L. 242/2026, comma 25) prevede un'imposta sostitutiva del 5% sugli aumenti pagati nel 2027 per i rinnovi dei contratti collettivi firmati tra il 2024 e il 2027, se nel 2026 il reddito da lavoro dipendente non ha superato 33.000 euro. In quel caso il netto è più alto di quello in tabella. Non vale per gli aumenti individuali concordati con l'azienda.${LEGGE_2027_DEFINITIVA ? '' : ' La norma attende il voto finale del Senato.'}`,
    },
    {
      domanda: `Quanto è ${k} euro lordi all'anno su ogni busta paga?`,
      risposta: `Su 13 mensilità sono ${formatEuro(importo / 13)} lordi al mese, su 14 sono ${formatEuro(importo / 14)}. In netto, partendo da 30.000 euro di RAL, diventano ${formatEuro(r30.nettoMese13)} su 13 mensilità e ${formatEuro(r30.nettoMese14)} su 14.`,
    },
  ]
}

/* ---------- Confronti tra due RAL ---------- */

export interface ConfrontoRal {
  a: RisultatoStipendio
  b: RisultatoStipendio
  /** Netto annuo in più con la RAL più alta */
  annuo: number
  mese13: number
  /** Quota della differenza lorda che resta in tasca, in % */
  resta: number
  /** Differenza netta annua per regione, dalla più alta */
  regioni: { id: string; nome: string; a: number; b: number; annuo: number }[]
}

export function confrontoRal(ralA: number, ralB: number): ConfrontoRal {
  const a = calcola(ralA)
  const b = calcola(ralB)
  const annuo = b.nettoAnnuo - a.nettoAnnuo
  const regioni = REGIONI_ORDINATE.map(({ id, nome }) => {
    const x = calcolaStipendio({ ...DEFAULT_INPUT, ral: ralA, regione: id })
    const y = calcolaStipendio({ ...DEFAULT_INPUT, ral: ralB, regione: id })
    return { id, nome, a: x.nettoMensile, b: y.nettoMensile, annuo: y.nettoAnnuo - x.nettoAnnuo }
  }).sort((x, y) => y.annuo - x.annuo)
  return { a, b, annuo, mese13: annuo / 13, resta: (annuo / (ralB - ralA)) * 100, regioni }
}

export function rispostaConfronto(ralA: number, ralB: number): string {
  const c = confrontoRal(ralA, ralB)
  return `Tra ${formatNumero(ralA)} e ${formatNumero(ralB)} euro di RAL ci sono circa ${formatEuro(c.mese13)} netti al mese di differenza su 13 mensilità: ${formatEuro(c.a.nettoMensile)} contro ${formatEuro(c.b.nettoMensile)}. In un anno sono ${formatEuro(c.annuo)} netti in più su ${formatNumero(ralB - ralA)} euro lordi, il ${formatPercent(c.resta)}.`
}

export function faqConfronto(ralA: number, ralB: number): Faq[] {
  const c = confrontoRal(ralA, ralB)
  const [ka, kb] = [formatNumero(ralA), formatNumero(ralB)]
  const prima = c.regioni[0]
  const ultima = c.regioni[c.regioni.length - 1]
  const tasse = c.b.trattenute - c.a.trattenute
  const bonus = c.a.trattamentoIntegrativo + c.a.bonusCuneo - c.b.trattamentoIntegrativo - c.b.bonusCuneo
  return [
    { domanda: `Quanto cambia in tasca tra ${ka} e ${kb} euro di RAL?`, risposta: rispostaConfronto(ralA, ralB) },
    {
      domanda: `Dove finisce il resto dei ${formatNumero(ralB - ralA)} euro lordi?`,
      risposta: `In contributi e tasse: ${formatEuro(c.b.contributiInps - c.a.contributiInps)} in più di INPS, ${formatEuro(c.b.irpefNetta - c.a.irpefNetta)} di IRPEF e ${formatEuro(tasse - (c.b.contributiInps - c.a.contributiInps) - (c.b.irpefNetta - c.a.irpefNetta))} di addizionali${bonus > 0.5 ? `, più ${formatEuro(bonus)} di bonus in busta paga che non spettano più` : ''}.`,
    },
    {
      domanda: 'La differenza cambia da regione a regione?',
      risposta: `Poco: va da ${formatEuro(ultima.annuo)} netti all'anno (${ultima.nome}) a ${formatEuro(prima.annuo)} (${prima.nome}), per via dell'addizionale regionale.`,
    },
    {
      domanda: `Cosa guardare oltre alla RAL per scegliere tra ${ka} e ${kb} euro?`,
      risposta: `Il netto in più è di ${formatEuro(c.annuo)} all'anno: confrontalo con quello che cambia tra le due offerte, come buoni pasto, welfare, giorni di lavoro da remoto e costo del tragitto. Controlla anche le mensilità: a parità di RAL, 14 mensilità danno buste paga più basse di 13 ma lo stesso netto annuo.`,
    },
  ]
}

/* ---------- Guida: 13 o 14 mensilità ---------- */

export const RAL_MENSILITA = [20_000, 25_000, 28_000, 30_000, 35_000, 40_000, 45_000, 50_000, 60_000, 80_000]

export function rispostaMensilita(): string {
  const n = calcola(30_000).nettoAnnuo
  return `A parità di RAL il netto annuo è lo stesso, cambia solo come viene diviso. Con 30.000 euro di RAL sono ${formatEuro(n / 13)} al mese su 13 mensilità o ${formatEuro(n / 14)} su 14: ${formatEuro(n / 13 - n / 14)} in meno ogni mese, ma una mensilità in più.`
}

export function faqMensilita(): Faq[] {
  const ral14 = 2_000 * 14
  const ral13 = 2_000 * 13
  return [
    { domanda: 'Conviene avere 13 o 14 mensilità?', risposta: rispostaMensilita() },
    {
      domanda: 'Come confronto due offerte con mensilità diverse?',
      risposta: `Confronta la RAL, non lo stipendio mensile. Se un'offerta dice 2.000 euro lordi al mese, su 13 mensilità la RAL è ${formatNumero(ral13)} euro e su 14 è ${formatNumero(ral14)}: in un anno sono circa ${formatEuro(calcola(ral14).nettoAnnuo - calcola(ral13).nettoAnnuo)} netti di differenza.`,
    },
    {
      domanda: 'Quando arrivano tredicesima e quattordicesima?',
      risposta: 'La tredicesima a dicembre, di solito prima di Natale. La quattordicesima, se il contratto collettivo la prevede, di solito tra giugno e luglio.',
    },
    {
      domanda: 'La tredicesima netta è uguale a uno stipendio normale?',
      risposta:
        'Di solito è un po\' più bassa, perché su quella busta paga non si applicano le detrazioni per lavoro dipendente, che sono già distribuite sugli altri mesi. I valori mensili di questa pagina sono una media: netto annuo diviso per il numero di mensilità.',
    },
    {
      domanda: 'Chi decide se ho 13 o 14 mensilità?',
      risposta: 'Il contratto collettivo (CCNL) applicato dall\'azienda. Lo trovi indicato in busta paga e nella lettera di assunzione.',
    },
  ]
}

/* ---------- Guida: da 35.000 a 40.000 € ---------- */

export const PASSI_CUNEO = Array.from({ length: 20 }, (_, i) => aumento(30_000 + i * 1_000, 1_000))

export function rispostaCuneo(): string {
  const r = aumento(35_000, 5_000)
  return `Passando da 35.000 a 40.000 euro di RAL restano circa ${formatEuro(r.nettoAnno)} netti all'anno, ${formatEuro(r.nettoMese13)} al mese su 13 mensilità: il ${formatPercent(r.resta)} dell'aumento lordo.`
}

export function faqCuneo(): Faq[] {
  const basso = aumento(29_000, 5_000)
  const alto = aumento(45_000, 5_000)
  return [
    { domanda: 'Quanto netto in più si prende passando da 35.000 a 40.000 euro di RAL?', risposta: rispostaCuneo() },
    {
      domanda: 'Perché tra 35.000 e 44.000 euro di RAL un aumento rende così poco?',
      risposta: `Perché calano due detrazioni insieme. Quella del cuneo fiscale vale 1.000 euro fino a 32.000 euro di reddito imponibile e scende a zero a 40.000: 125 euro in meno ogni 1.000 euro di reddito. Quella per lavoro dipendente cala di circa 87 euro ogni 1.000. Si sommano al 33% di IRPEF, alle addizionali e ai contributi. In RAL la fascia va da circa ${circa(ralDaImponibile(32_000))} a circa ${circa(ralDaImponibile(40_000))}.`,
    },
    {
      domanda: 'Conviene comunque accettare l\'aumento?',
      risposta: `Sì, il netto cresce e crescono anche TFR e contributi per la pensione. Però può valere la pena chiedere una parte in welfare o in versamenti al fondo pensione, che entro i limiti di legge non sono tassati come lo stipendio. Per confronto, 5.000 euro in più rendono ${formatEuro(basso.nettoAnno)} netti partendo da 29.000 euro e ${formatEuro(alto.nettoAnno)} partendo da 45.000.`,
    },
  ]
}

/* ---------- Guida: IRPEF under 30 ---------- */

export interface RigaUnder30 {
  ral: number
  imponibile: number
  risparmio: number
}

/**
 * IRPEF risparmiata tassando il 70% del reddito. Stima prudente: detrazioni invariate (calcolate sul reddito intero),
 * nessun risparmio sulle addizionali. Vale per redditi entro 40.000 €.
 */
export function under30(ral: number): RigaUnder30 {
  const r = calcola(ral, 2027)
  const taglio = impostaProgressiva(r.imponibile, IRPEF_2026) - impostaProgressiva(r.imponibile * 0.7, IRPEF_2026)
  return { ral, imponibile: r.imponibile, risparmio: Math.min(taglio, r.irpefNetta) }
}

export const RAL_UNDER30 = [20_000, 22_000, 24_000, 26_000, 28_000, 30_000, 32_000, 35_000, 38_000, 40_000]

export function rispostaUnder30(): string {
  const r = under30(28_000)
  return `Chi firma il primo contratto a tempo indeterminato nel 2026 o nel 2027, prima di compiere 30 anni e nel settore privato, nel 2027 paga l'IRPEF solo sul 70% dello stipendio, entro 40.000 euro di reddito. Con 28.000 euro di RAL sono circa ${formatEuro(r.risparmio)} di IRPEF in meno all'anno.`
}

export function faqUnder30(): Faq[] {
  return [
    {
      domanda: 'Chi ha diritto allo sconto IRPEF under 30 nel 2027?',
      risposta:
        'I dipendenti del settore privato che firmano il primo contratto a tempo indeterminato della loro vita nel 2026 o nel 2027 e che al momento dell\'assunzione non hanno ancora compiuto 30 anni. Restano fuori i dipendenti pubblici, i contratti a termine e chi ha già avuto un contratto a tempo indeterminato.',
    },
    {
      domanda: 'Se compio 30 anni nel 2027 perdo lo sconto?',
      risposta: 'No. Conta l\'età al momento dell\'assunzione: se avevi meno di 30 anni lo sconto resta fino a fine 2027.',
    },
    {
      domanda: 'Se cambio lavoro perdo lo sconto?',
      risposta: 'No, se il nuovo contratto è di nuovo a tempo indeterminato. Lo sconto continua sui redditi percepiti nel 2027.',
    },
    {
      domanda: 'Lo sconto vale anche negli anni successivi?',
      risposta: 'No, il testo riguarda i redditi percepiti nel 2027. Per gli anni dopo servirebbe una nuova legge.',
    },
    {
      domanda: 'Lo sconto è già in vigore?',
      risposta: `${STATO_2027} Per l'applicazione in busta paga serviranno anche le istruzioni dell'Agenzia delle Entrate.`,
    },
  ]
}

/* ---------- Meta e FAQ per pagina ---------- */

export type PaginaGuida = { tipo: 'anno-2027' } | { tipo: 'guide' } | { tipo: 'aumento'; importo: number } | { tipo: 'confronto'; a: number; b: number } | { tipo: 'guida'; slug: SlugGuida }

export const PAGINE_GUIDA: PaginaGuida[] = [
  { tipo: 'anno-2027' },
  { tipo: 'guide' },
  ...AUMENTI.map((importo): PaginaGuida => ({ tipo: 'aumento', importo })),
  ...CONFRONTI.map(([a, b]): PaginaGuida => ({ tipo: 'confronto', a, b })),
  ...GUIDE.map((slug): PaginaGuida => ({ tipo: 'guida', slug })),
]

export function pathPaginaGuida(p: PaginaGuida): string {
  switch (p.tipo) {
    case 'anno-2027':
      return PATH_2027
    case 'guide':
      return PATH_GUIDE
    case 'aumento':
      return pathAumento(p.importo)
    case 'confronto':
      return pathConfronto(p.a, p.b)
    case 'guida':
      return pathGuida(p.slug)
  }
}

export function metaGuida(p: PaginaGuida) {
  const path = pathPaginaGuida(p)
  const home = { nome: 'Home', path: '/' }
  const guide = { nome: 'Guide', path: PATH_GUIDE }
  switch (p.tipo) {
    case 'anno-2027':
      return {
        path,
        title: 'Stipendio netto 2027: calcolo, nuovi scaglioni IRPEF e tabella | StipendioNetto',
        description: `Quanto cambia lo stipendio netto nel 2027: IRPEF al 33% fino a 55.000 euro, tabella 2026 e 2027 a confronto per ogni RAL e calcolatore.`,
        h1: 'Stipendio netto 2027: cosa cambia in busta paga',
        breadcrumb: [home, { nome: 'Stipendio netto 2027', path }],
      }
    case 'guide':
      return {
        path,
        title: 'Guide allo stipendio netto: confronti, aumenti e IRPEF 2027 | StipendioNetto',
        description: 'Quanto netto cambia tra due RAL, quanto resta di un aumento lordo, 13 o 14 mensilità, novità 2027 e sconto IRPEF under 30.',
        h1: 'Guide allo stipendio netto',
        breadcrumb: [home, guide],
      }
    case 'aumento': {
      const k = formatNumero(p.importo)
      const r = aumento(30_000, p.importo)
      return {
        path,
        title: `Aumento di ${k} € lordi: quanto netto al mese? | StipendioNetto`,
        description: `${k} euro lordi in più all'anno sono circa ${formatEuro(r.nettoMese13)} netti al mese partendo da 30.000 euro di RAL. Tabella per ogni RAL di partenza, su 13 e 14 mensilità.`,
        h1: `Aumento di ${k} euro lordi: quanto netto?`,
        breadcrumb: [home, guide, { nome: `Aumento di ${k} €`, path }],
      }
    }
    case 'confronto': {
      const [ka, kb] = [formatNumero(p.a), formatNumero(p.b)]
      const c = confrontoRal(p.a, p.b)
      return {
        path,
        title: `RAL ${ka} o ${kb} €: quanto cambia il netto? | StipendioNetto`,
        description: `${formatEuro(c.a.nettoMensile)} contro ${formatEuro(c.b.nettoMensile)} netti al mese su 13 mensilità: ${formatEuro(c.mese13)} di differenza. Confronto voce per voce e regione per regione.`,
        h1: `${ka} o ${kb} euro di RAL: quanto cambia in tasca`,
        breadcrumb: [home, guide, { nome: `${ka} o ${kb} €`, path }],
      }
    }
    case 'guida':
      if (p.slug === 'da-lordo-a-netto-mensile')
        return {
          path,
          title: `Da lordo a netto mensile ${ANNO}: tabella da 1.000 a 5.000 € | StipendioNetto`,
          description: `1.600 euro lordi al mese sono circa ${formatEuro(lordoMensile(1_600).netto13)} netti, 2.000 circa ${formatEuro(lordoMensile(2_000).netto13)}. Tabella ${ANNO} dal lordo mensile al netto, su 13 e 14 mensilità.`,
          h1: `Da lordo a netto mensile: la tabella ${ANNO}`,
          breadcrumb: [home, guide, { nome: 'Da lordo a netto mensile', path }],
        }
      if (p.slug === 'stipendio-netto-apprendistato')
        return {
          path,
          title: `Stipendio netto apprendistato ${ANNO}: calcolo e tabella | StipendioNetto`,
          description: `${rispostaApprendistato()} Tabella per ogni RAL e differenza con un contratto ordinario.`,
          h1: `Stipendio netto in apprendistato (${ANNO})`,
          breadcrumb: [home, guide, { nome: 'Apprendistato', path }],
        }
      if (p.slug === 'stipendio-netto-part-time')
        return {
          path,
          title: `Stipendio netto part time ${ANNO}: 20, 24, 30 ore, tabella | StipendioNetto`,
          description: `${rispostaPartTime()}`,
          h1: `Stipendio netto part time: quanto resta con meno ore (${ANNO})`,
          breadcrumb: [home, guide, { nome: 'Part time', path }],
        }
      if (p.slug === '13-o-14-mensilita')
        return {
          path,
          title: '13 o 14 mensilità: cosa cambia nel netto, con tabella | StipendioNetto',
          description: 'A parità di RAL il netto annuo è uguale. Tabella del netto mensile su 12, 13 e 14 mensilità e quali contratti collettivi prevedono la quattordicesima.',
          h1: '13 o 14 mensilità: cosa cambia davvero',
          breadcrumb: [home, guide, { nome: '13 o 14 mensilità', path }],
        }
      if (p.slug === 'irpef-under-30-2027')
        return {
          path,
          title: 'IRPEF under 30 nel 2027: chi paga sul 70% e quanto risparmia | StipendioNetto',
          description: 'Primo contratto a tempo indeterminato prima dei 30 anni: nel 2027 l\'IRPEF si paga sul 70% dello stipendio. Requisiti, limiti e risparmio per RAL.',
          h1: 'IRPEF under 30 nel 2027: chi ne ha diritto e quanto vale',
          breadcrumb: [home, guide, { nome: 'IRPEF under 30', path }],
        }
      return {
        path,
        title: 'Da 35.000 a 40.000 € di RAL: quanto netto in più? | StipendioNetto',
        description: `${rispostaCuneo()} Perché in questa fascia un aumento rende meno, con la tabella ogni 1.000 euro.`,
        h1: 'Da 35.000 a 40.000 euro di RAL: quanto netto in più?',
        breadcrumb: [home, guide, { nome: 'Da 35.000 a 40.000 €', path }],
      }
  }
}

export function faqGuida(p: PaginaGuida): Faq[] {
  switch (p.tipo) {
    case 'anno-2027':
      return faq2027()
    case 'guide':
      return []
    case 'aumento':
      return faqAumento(p.importo)
    case 'confronto':
      return faqConfronto(p.a, p.b)
    case 'guida':
      if (p.slug === 'da-lordo-a-netto-mensile') return faqLordoMensile()
      if (p.slug === 'stipendio-netto-apprendistato') return faqApprendistato()
      if (p.slug === 'stipendio-netto-part-time') return faqPartTime()
      return p.slug === 'irpef-under-30-2027' ? faqUnder30() : p.slug === '13-o-14-mensilita' ? faqMensilita() : faqCuneo()
  }
}

/** Riconosce le pagine 2027 e le guide dal percorso (senza slash finale né .html) */
export const paginaGuidaDaPath = (p: string): PaginaGuida | undefined => PAGINE_GUIDA.find((x) => pathPaginaGuida(x).replace(/\/$/, '') === p)
