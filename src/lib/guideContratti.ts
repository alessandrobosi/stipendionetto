/**
 * Dati e testi delle guide "da lordo a netto mensile", apprendistato e part time.
 * Nascono dalle ricerche con cui il sito compariva su Google senza avere una pagina adatta (dicembre 2026).
 */
import { formatEuro, formatNumero, percentoCon } from './format'
import { ANNO, DEFAULT_INPUT, calcolaStipendio, type RisultatoStipendio } from './stipendio'

interface Faq {
  domanda: string
  risposta: string
}

const calcola = (ral: number, apprendista = false): RisultatoStipendio => calcolaStipendio({ ...DEFAULT_INPUT, ral, apprendista })

/* ---------- Da lordo mensile a netto ---------- */

/** Lordo mensile: ogni 50 € da 1.000 a 2.500, poi ogni 100 € fino a 5.000 */
export const LORDI_MENSILI = [...Array.from({ length: 31 }, (_, i) => 1_000 + i * 50), ...Array.from({ length: 25 }, (_, i) => 2_600 + i * 100)]

export interface RigaLordoMensile {
  lordo: number
  ral13: number
  netto13: number
  ral14: number
  netto14: number
}

export function lordoMensile(lordo: number): RigaLordoMensile {
  return { lordo, ral13: lordo * 13, netto13: calcola(lordo * 13).nettoAnnuo / 13, ral14: lordo * 14, netto14: calcola(lordo * 14).nettoAnnuo / 14 }
}

export function rispostaLordoMensile(): string {
  const [a, b, c] = [1_600, 2_000, 2_500].map(lordoMensile)
  return `Nel ${ANNO} 1.600 euro lordi al mese diventano circa ${formatEuro(a.netto13)} netti, 2.000 euro lordi circa ${formatEuro(b.netto13)} e 2.500 euro lordi circa ${formatEuro(c.netto13)}, con 13 mensilità.`
}

const faqLordo = (lordo: number): Faq => {
  const r = lordoMensile(lordo)
  const k = formatNumero(lordo)
  return {
    domanda: `${k} euro lordi al mese quanto sono netti?`,
    risposta: `Circa ${formatEuro(r.netto13)} netti al mese con 13 mensilità (RAL ${formatNumero(r.ral13)} euro) e circa ${formatEuro(r.netto14)} con 14 (RAL ${formatNumero(r.ral14)} euro).`,
  }
}

export function faqLordoMensile(): Faq[] {
  const r = lordoMensile(1_600)
  return [
    ...[1_500, 1_600, 1_800, 2_000, 2_500, 3_000].map(faqLordo),
    {
      domanda: 'Perché con 14 mensilità il netto al mese è più basso?',
      risposta: `Perché a parità di lordo mensile la RAL è più alta e la percentuale di tasse cresce un po'. Con 1.600 euro lordi il netto mensile scende da ${formatEuro(r.netto13)} a ${formatEuro(r.netto14)}, ma in un anno incassi ${formatEuro(r.netto14 * 14 - r.netto13 * 13)} in più, perché le buste paga sono 14.`,
    },
    {
      domanda: 'La busta paga di un mese può essere diversa da questa tabella?',
      risposta:
        'Sì. Qui il netto è una media: totale dell\'anno diviso per le mensilità. In un mese normale il netto è un po\' più alto, perché le detrazioni sono concentrate sui 12 mesi, mentre tredicesima e quattordicesima sono più basse. A dicembre può esserci anche il conguaglio.',
    },
  ]
}

/* ---------- Apprendistato ---------- */

export const RAL_APPRENDISTATO = [14_000, 15_000, 16_000, 17_000, 18_000, 19_000, 20_000, 21_000, 22_000, 23_000, 24_000, 25_000, 26_000, 28_000, 30_000, 32_000, 35_000]

export function apprendistato(ral: number) {
  const app = calcola(ral, true)
  const ordinario = calcola(ral)
  return { ral, app, ordinario, inAnno: app.nettoAnnuo - ordinario.nettoAnnuo }
}

export function rispostaApprendistato(): string {
  const r = apprendistato(20_000)
  return `Un apprendista con 20.000 euro di RAL nel ${ANNO} prende circa ${formatEuro(r.app.nettoMensile)} netti al mese su 13 mensilità, contro ${formatEuro(r.ordinario.nettoMensile)} di un dipendente con lo stesso lordo: versa il 5,84% di contributi INPS invece del 9,19%.`
}

export function faqApprendistato(): Faq[] {
  const r18 = apprendistato(18_000)
  const r25 = apprendistato(25_000)
  const contributi = r25.ordinario.contributiInps - r25.app.contributiInps
  return [
    { domanda: 'Quanto prende netto un apprendista al mese?', risposta: rispostaApprendistato() },
    {
      domanda: 'Un apprendista paga l\'IRPEF?',
      risposta: `Sì, con gli stessi scaglioni e le stesse detrazioni degli altri dipendenti. Con 18.000 euro di RAL, tolte le detrazioni, sono ${formatEuro(r18.app.irpefNetta)} di IRPEF all'anno.`,
    },
    {
      domanda: 'Perché il vantaggio in busta è più piccolo dello sconto sui contributi?',
      risposta: `Perché i contributi si tolgono dal reddito tassato: pagandone meno, cresce l'imponibile IRPEF. Con 25.000 euro di RAL l'apprendista versa ${formatEuro(contributi)} di contributi in meno, ma di netto ne vede ${formatEuro(r25.inAnno)}.`,
    },
    {
      domanda: 'Cosa succede al netto quando finisce l\'apprendistato?',
      risposta: `Quando passi all'aliquota ordinaria (9,19%), a parità di RAL il netto scende: con 25.000 euro sono circa ${formatEuro(r25.inAnno / 13)} al mese in meno. Di solito però sale la retribuzione, perché si arriva al livello pieno del contratto collettivo.`,
    },
    {
      domanda: 'La RAL di un apprendista è più bassa?',
      risposta:
        'Spesso sì. I contratti collettivi possono pagarlo in percentuale rispetto al livello finale oppure inquadrarlo fino a due livelli sotto. Le regole precise sono nel CCNL indicato nella lettera di assunzione.',
    },
  ]
}

/* ---------- Part time ---------- */

export const PERCENTUALI_PART_TIME = [50, 60, 75, 80]
export const RAL_PART_TIME = [20_000, 22_000, 24_000, 26_000, 28_000, 30_000, 32_000, 35_000, 40_000, 45_000, 50_000]

/** Netto del part time con contratto attivo tutto l'anno: la RAL si riduce, i giorni di detrazione no */
export function partTime(ralPiena: number, percentuale: number) {
  const pieno = calcola(ralPiena)
  const ridotto = calcola((ralPiena * percentuale) / 100)
  return { ralPiena, percentuale, pieno, ridotto, quotaNetto: (ridotto.nettoAnnuo / pieno.nettoAnnuo) * 100 }
}

export function rispostaPartTime(): string {
  const r = partTime(28_000, 50)
  return `Con un part time al 50% il netto si riduce meno della metà. Se a tempo pieno la RAL è 28.000 euro (${formatEuro(r.pieno.nettoMensile)} netti al mese), con 20 ore a settimana su 40 diventa 14.000 euro e il netto è circa ${formatEuro(r.ridotto.nettoMensile)} su 13 mensilità: ${percentoCon('il', r.quotaNetto)} di prima.`
}

export function faqPartTime(): Faq[] {
  const r75 = partTime(28_000, 75)
  const r80 = partTime(30_000, 80)
  return [
    { domanda: 'Quanto si prende netto con un part time di 20 ore?', risposta: rispostaPartTime() },
    {
      domanda: 'E con 30 ore a settimana su 40?',
      risposta: `È un part time al 75%. Con 28.000 euro di RAL a tempo pieno la RAL diventa ${formatNumero(r75.ridotto.ral)} euro e il netto circa ${formatEuro(r75.ridotto.nettoMensile)} al mese su 13 mensilità, ${percentoCon('il', r75.quotaNetto)} di quello a tempo pieno.`,
    },
    {
      domanda: 'Perché il netto cala meno delle ore?',
      risposta:
        'Perché con un reddito più basso si pagano aliquote più basse e crescono detrazioni e bonus. Le detrazioni per lavoro dipendente dipendono dai giorni coperti dal contratto, non dalle ore lavorate ogni giorno.',
    },
    {
      domanda: 'Quanto perdo passando dal tempo pieno all\'80%?',
      risposta: `Con 30.000 euro di RAL passi da ${formatEuro(r80.pieno.nettoMensile)} a ${formatEuro(r80.ridotto.nettoMensile)} netti al mese su 13 mensilità: lavori il 20% in meno e il netto cala ${percentoCon('del', 100 - r80.quotaNetto)}. Si riducono in proporzione anche TFR e contributi per la pensione.`,
    },
    {
      domanda: 'Come si calcola la percentuale di part time?',
      risposta: 'Ore settimanali del tuo contratto divise per le ore a tempo pieno previste dal CCNL, spesso 40 ma a volte 38 o 36. Con 24 ore su 40 la percentuale è il 60%.',
    },
  ]
}
