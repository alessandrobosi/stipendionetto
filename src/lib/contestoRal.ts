/**
 * Contesto che cambia da una RAL all'altra: come si colloca rispetto agli stipendi italiani, quali regole fiscali
 * pesano in quella fascia, quanto diventa il netto in casi diversi da quello standard.
 *
 * Fonte dei dati sugli stipendi: JobPricing, Salary Outlook 2026 (dati 2025, dipendenti del settore privato,
 * part-time riportati al tempo pieno). Medie = RAL; decili e quartili = RGA, cioè fisso più variabile.
 */
import { formatEuro, formatNumero, percentoCon } from './format'
import { ANNO, DEFAULT_INPUT, IRPEF, calcolaStipendio, type InputStipendio } from './stipendio'
import type { DatiRal, Faq } from './pagine'

export const FONTE_STIPENDI = {
  nome: 'JobPricing, Salary Outlook 2026',
  url: 'https://jpcondivisi.s3.eu-west-1.amazonaws.com/Whitepaper-guide+e+altri+documenti+/Up+to+date/JP+Salary+Outlook_ed_I.pdf',
}
export const RAL_MEDIA = 32_991
export const MEDIE_RUOLO = { operai: 27_909, impiegati: 34_635, quadri: 58_551, dirigenti: 106_556 }
export const SOGLIE_STIPENDI = { decile1: 25_567, quartile1: 27_557, mediana: 31_012, quartile3: 35_294, decile9: 40_670 }

type Fascia = 0 | 1 | 2 | 3 | 4 | 5
const fascia = (ral: number): Fascia => {
  const s = SOGLIE_STIPENDI
  return ral < s.decile1 ? 0 : ral < s.quartile1 ? 1 : ral < s.mediana ? 2 : ral < s.quartile3 ? 3 : ral < s.decile9 ? 4 : 5
}

const ruoloVicino = (ral: number) =>
  (Object.entries(MEDIE_RUOLO) as [keyof typeof MEDIE_RUOLO, number][]).reduce((m, x) => (Math.abs(x[1] - ral) < Math.abs(m[1] - ral) ? x : m))

/** Dove si colloca la RAL tra gli stipendi a tempo pieno del settore privato */
export function posizioneRal(ral: number): string {
  const s = SOGLIE_STIPENDI
  const dove = [
    `nel 10% più basso, che arriva fino a ${formatNumero(s.decile1)} euro`,
    `tra il 10% e il 25% più basso (il primo quarto finisce a ${formatNumero(s.quartile1)} euro)`,
    `nella metà bassa, sotto la mediana di ${formatNumero(s.mediana)} euro`,
    `nella metà alta, sopra la mediana di ${formatNumero(s.mediana)} euro`,
    `nel quarto più alto, che comincia a ${formatNumero(s.quartile3)} euro`,
    `nel 10% più alto, che comincia a ${formatNumero(s.decile9)} euro`,
  ][fascia(ral)]
  const diff = ((ral - RAL_MEDIA) / RAL_MEDIA) * 100
  const [ruolo, media] = ruoloVicino(ral)
  const confronto = Math.abs(diff) < 1 ? 'praticamente uguale alla' : `${diff > 0 ? 'più alta' : 'più bassa'} ${percentoCon('del', Math.abs(Math.round(diff)))} rispetto alla`
  return `Tra i dipendenti a tempo pieno del settore privato, ${formatNumero(ral)} euro di RAL sono ${dove}. La cifra è ${confronto} RAL media nazionale (${formatNumero(RAL_MEDIA)} euro); la media di categoria più vicina è quella ${ruolo === 'operai' || ruolo === 'impiegati' ? 'degli' : 'dei'} ${ruolo}, ${formatNumero(media)} euro.`
}

/** Quali regole fiscali contano a questa RAL */
export function regoleRal(d: DatiRal): string {
  const r = d.r13
  const limite = IRPEF[ANNO][1][0]
  const perMille = `Di 1.000 euro lordi in più ne resterebbero circa ${formatNumero(1_000 - d.aliquotaMarginale * 10)}.`
  if (r.imponibile <= 15_000)
    return `Qui i bonus contano molto: ${formatEuro(r.trattamentoIntegrativo)} di trattamento integrativo e ${formatEuro(r.bonusCuneo)} di somma esente del cuneo fiscale si aggiungono al netto. Sono ${percentoCon('il', ((r.trattamentoIntegrativo + r.bonusCuneo) / r.nettoAnnuo) * 100)} di tutto quello che incassi in un anno. ${r.irpefNetta === 0 ? 'Le detrazioni azzerano l\'IRPEF e con lei le addizionali.' : `L'IRPEF, tolte le detrazioni, è di ${formatEuro(r.irpefNetta)}.`}`
  if (r.imponibile <= 20_000)
    return `Il trattamento integrativo non spetta più, perché l'imponibile supera 15.000 euro, ma resta la somma esente del cuneo fiscale: ${formatEuro(r.bonusCuneo)} all'anno che si aggiungono al netto. La detrazione per lavoro dipendente vale ${formatEuro(r.detrazioneLavoro)} e copre ${percentoCon('il', (r.detrazioneLavoro / r.irpefLorda) * 100)} dell'IRPEF lorda. ${perMille}`
  if (r.imponibile <= 28_000)
    return `Tutto l'imponibile sta nel primo scaglione IRPEF, al 23%, e la detrazione del cuneo fiscale è piena: ${formatEuro(r.detrazioneCuneo)}. La detrazione per lavoro dipendente vale altri ${formatEuro(r.detrazioneLavoro)}, ma scende a ogni aumento: per questo la tassazione reale di un euro in più è più alta del 23%. ${perMille}`
  if (r.imponibile <= 32_000)
    return `Hai appena superato il primo scaglione: ${formatEuro(r.imponibile - 28_000)} di imponibile sono tassati al 33% e tutto il resto al 23%. La detrazione del cuneo fiscale è ancora piena, ${formatEuro(r.detrazioneCuneo)}. ${perMille}`
  if (r.imponibile <= 40_000)
    return `È la fascia in cui un aumento rende meno. La detrazione del cuneo fiscale, che vale 1.000 euro fino a 32.000 di imponibile, qui è scesa a ${formatEuro(r.detrazioneCuneo)} e si azzera a 40.000; intanto cala anche quella per lavoro dipendente, ora ${formatEuro(r.detrazioneLavoro)}. ${perMille}`
  if (r.imponibile <= 50_000)
    return `La detrazione del cuneo fiscale non spetta più e quella per lavoro dipendente è ridotta a ${formatEuro(r.detrazioneLavoro)}: finisce a 50.000 euro di imponibile. ${formatEuro(r.imponibile - 28_000)} sono tassati al 33%. ${perMille}`
  if (r.imponibile <= limite)
    return `A questo livello non spettano più detrazioni per lavoro dipendente né per il cuneo fiscale. L'imponibile resta sotto ${formatNumero(limite)} euro, quindi l'aliquota più alta che paghi è il 33%. ${perMille}`
  return `Non spettano più detrazioni per lavoro dipendente né per il cuneo fiscale, e ${formatEuro(r.imponibile - limite)} di imponibile, la parte sopra ${formatNumero(limite)} euro, sono tassati al 43%. Sulla retribuzione oltre 56.224 euro si paga anche l'1% in più di INPS. ${perMille}`
}

/** Netto in situazioni diverse da quella standard, a parità di RAL a tempo pieno */
export function casiRal(ral: number): { nome: string; mensile13: number; differenza: number }[] {
  const base = calcolaStipendio({ ...DEFAULT_INPUT, ral }).nettoMensile
  const caso = (nome: string, x: Partial<InputStipendio>) => {
    const m = calcolaStipendio({ ...DEFAULT_INPUT, ral, ...x }).nettoMensile
    return { nome, mensile13: m, differenza: m - base }
  }
  return [
    ...(ral <= 45_000 ? [caso('Apprendista', { apprendista: true })] : []),
    ...(ral <= 80_000 ? [caso('Con coniuge a carico', { coniugeACarico: true })] : []),
    ...(ral <= 90_000 ? [caso('Con un figlio di 21-29 anni a carico', { figli: 1 })] : []),
    caso('Part time al 75%', { ral: ral * 0.75 }),
    caso('Part time al 50%', { ral: ral * 0.5 }),
  ]
}

export function faqBuonoStipendio(d: DatiRal): Faq {
  return {
    domanda: `${formatNumero(d.ral)} euro di RAL sono un buono stipendio?`,
    risposta: `${posizioneRal(d.ral)} In tasca sono circa ${formatEuro(d.mensile13)} al mese su 13 mensilità. Quanto bastano dipende soprattutto da dove vivi e dall'affitto. Dati sugli stipendi: ${FONTE_STIPENDI.nome}.`,
  }
}

/** Versione inglese della posizione */
export function posizioneRalEn(ral: number): string {
  const s = SOGLIE_STIPENDI
  const dove = [
    `in the lowest 10%, which ends at ${formatEuro(s.decile1)}`,
    `in the lowest quarter, which ends at ${formatEuro(s.quartile1)}`,
    `in the lower half, below the median of ${formatEuro(s.mediana)}`,
    `in the upper half, above the median of ${formatEuro(s.mediana)}`,
    `in the top quarter, which starts at ${formatEuro(s.quartile3)}`,
    `in the top 10%, which starts at ${formatEuro(s.decile9)}`,
  ][fascia(ral)]
  const diff = Math.round(((ral - RAL_MEDIA) / RAL_MEDIA) * 100)
  const [ruolo, media] = ruoloVicino(ral)
  const nomi = { operai: 'blue-collar workers', impiegati: 'office workers', quadri: 'middle managers', dirigenti: 'executives' }
  return `Among full-time private-sector employees in Italy, ${formatEuro(ral)} gross is ${dove}. It is ${diff === 0 ? 'in line with' : `${Math.abs(diff)}% ${diff > 0 ? 'above' : 'below'}`} the national average gross salary (${formatEuro(RAL_MEDIA)}); the closest category average is that of ${nomi[ruolo]}, ${formatEuro(media)}.`
}

export function faqBuonoStipendioEn(d: DatiRal): Faq {
  return {
    domanda: `Is ${formatEuro(d.ral)} a good salary in Italy?`,
    risposta: `${posizioneRalEn(d.ral)} You take home about ${formatEuro(d.mensile13)} a month over 13 payments. How far that goes depends mostly on where you live: rent in Milan or Rome is far higher than in smaller cities. Salary data: ${FONTE_STIPENDI.nome}.`,
  }
}
