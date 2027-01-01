/**
 * Motore di calcolo dello stipendio netto per lavoratori dipendenti, anni 2026 e 2027 (vedi IRPEF).
 *
 * Fonti normative principali (da verificare a ogni Legge di Bilancio):
 * - IRPEF 3 scaglioni, art. 11 TUIR come modificato dalla L. 199/2025 art. 1 c. 3 (23% / 33% / 43%)
 * - Detrazioni lavoro dipendente, art. 13 TUIR
 * - Cuneo fiscale strutturale, L. 207/2024 art. 1 c. 4-9 (somma esente + ulteriore detrazione)
 * - Trattamento integrativo, DL 3/2020
 * - Detrazioni familiari, art. 12 TUIR (figli 21-29 anni, coniuge, altri familiari)
 * - INPS: soglia aliquota aggiuntiva 1% a 56.224 € (circolare INPS n. 6 del 30/01/2026)
 * - Addizionali regionali: tabelle MEF 2026, vedi regioni.ts
 * - 2027: secondo scaglione IRPEF fino a 55.000 € (L. 242/2026 art. 1 c. 29, nuovo comma 5-bis dell'art. 11 TUIR), solo per il 2027.
 *   Soglia INPS e addizionali 2027 non ancora pubblicate: si usano i valori 2026
 * - Rientro dei cervelli (lavoratori impatriati): art. 5 D.Lgs. 209/2023 (trasferiti dal 2024) e
 *   art. 16 D.Lgs. 147/2015 (regime previgente, trasferiti fino al 2023). Vedi rientro.ts
 *
 * Il CCNL (facoltativo, vedi ccnl.ts) cambia solo le mensilità, non il netto annuo.
 *
 * È una stima: non considera minimi e fondi dei CCNL, altri redditi, oneri deducibili/detraibili, conguagli.
 */
import { REGIONI, addizionaleRegionale, impostaProgressiva, type Scaglione } from './regioni'
import { redditoImponibileRientro, type RegimeRientro } from './rientro'
import type { Ccnl } from './ccnl'

export { impostaProgressiva }

export type Contratto = 'indeterminato' | 'determinato'

export interface InputStipendio {
  /** Anno delle regole fiscali; se manca vale ANNO */
  anno?: Anno
  /** Retribuzione annua lorda in euro */
  ral: number
  mensilita: number
  /** Chiave in REGIONI */
  regione: string
  /** Aliquota addizionale comunale in percentuale, es. 0.8 */
  addizionaleComunale: number
  contratto: Contratto
  apprendista: boolean
  /** Giorni di lavoro nell'anno (1-365) */
  giorni: number
  coniugeACarico: boolean
  /** Figli tra 21 e 29 anni a carico (i più piccoli hanno l'assegno unico) */
  figli: number
  /** Percentuale di carico dei figli: 100 o 50 */
  quotaFigli: 50 | 100
  altriFamiliari: number
  includiTrattamentoIntegrativo: boolean
  /** Welfare / fringe benefit esenti, sommati al netto */
  welfare: number
  /** Rientro dei cervelli (regime impatriati); 'no' = regole ordinarie */
  rientro: RegimeRientro
  /** CCNL applicato (facoltativo): serve a proporre le mensilità giuste */
  ccnl?: Ccnl
}

export interface RisultatoStipendio {
  ral: number
  contributiInps: number
  /** Reddito di lavoro dipendente: RAL meno contributi INPS */
  imponibile: number
  /** Parte del reddito esente per il rientro dei cervelli (0 senza regime) */
  quotaEsenteRientro: number
  /** Base imponibile di IRPEF e addizionali (= imponibile senza regime) */
  imponibileIrpef: number
  irpefLorda: number
  detrazioneLavoro: number
  detrazioniFamiliari: number
  detrazioneCuneo: number
  irpefNetta: number
  addizionaleRegionale: number
  addizionaleComunale: number
  trattamentoIntegrativo: number
  /** Somma esente da cuneo fiscale (redditi fino a 20.000 €) */
  bonusCuneo: number
  welfare: number
  nettoAnnuo: number
  nettoMensile: number
  /** Trattenute totali (INPS + IRPEF + addizionali) */
  trattenute: number
}

export type Anno = 2026 | 2027
export const ANNI: Anno[] = [2026, 2027]

/** Anno mostrato di default nel calcolatore e nelle pagine per RAL e per netto */
export const ANNO: Anno = 2027

/** Dati 2027 che mancano ancora: va aggiornata (o svuotata) quando escono circolare INPS e tabelle delle addizionali */
export const NOTA_DATI_2026 = 'Soglia INPS e addizionali 2027 non sono ancora uscite: usiamo quelle 2026.'
export const NOTA_DATI_2026_EN = 'The 2027 INPS threshold and regional surcharges are not out yet, so we use the 2026 ones.'

/** false finché la legge di bilancio 2027 non è approvata in via definitiva: le pagine 2027 lo dicono in chiaro */
export const LEGGE_2027_DEFINITIVA: boolean = true

export const IRPEF_2026: Scaglione[] = [
  [28_000, 23],
  [50_000, 33],
  [Infinity, 43],
]

export const IRPEF_2027: Scaglione[] = [
  [28_000, 23],
  [55_000, 33],
  [Infinity, 43],
]

export const IRPEF: Record<Anno, Scaglione[]> = { 2026: IRPEF_2026, 2027: IRPEF_2027 }

export const INPS = {
  aliquota: 9.19,
  aliquotaApprendista: 5.84,
  /** Prima fascia di retribuzione pensionabile 2026: sopra si paga l'1% in più (circ. INPS 6/2026) */
  sogliaAggiuntiva: 56_224,
  aliquotaAggiuntiva: 1,
}

export const DEFAULT_INPUT: InputStipendio = {
  ral: 30_000,
  mensilita: 13,
  regione: 'lombardia',
  addizionaleComunale: 0.8,
  contratto: 'indeterminato',
  apprendista: false,
  giorni: 365,
  coniugeACarico: false,
  figli: 0,
  quotaFigli: 100,
  altriFamiliari: 0,
  includiTrattamentoIntegrativo: true,
  welfare: 0,
  rientro: 'no',
}

const round2 = (n: number) => Math.round(n * 100) / 100

export function contributiInps(ral: number, apprendista: boolean): number {
  const base = (ral * (apprendista ? INPS.aliquotaApprendista : INPS.aliquota)) / 100
  const extra = Math.max(0, ral - INPS.sogliaAggiuntiva) * (INPS.aliquotaAggiuntiva / 100)
  return base + extra
}

/** Art. 13 c. 1 TUIR, versione 2025-2027 */
export function detrazioneLavoroDipendente(reddito: number, contratto: Contratto, giorni: number): number {
  const periodo = giorni / 365
  let d: number
  if (reddito <= 15_000) {
    d = 1_955 * periodo
    const minimo = contratto === 'determinato' ? 1_380 : 690
    d = Math.max(d, minimo)
  } else if (reddito <= 28_000) {
    d = (1_910 + (1_190 * (28_000 - reddito)) / 13_000) * periodo
  } else if (reddito <= 50_000) {
    d = ((1_910 * (50_000 - reddito)) / 22_000) * periodo
  } else {
    d = 0
  }
  if (reddito > 25_000 && reddito <= 35_000) d += 65 * periodo
  return d
}

/** Cuneo fiscale: somma esente (fino a 20k) come % del reddito di lavoro dipendente */
export function sommaEsenteCuneo(reddito: number): number {
  if (reddito <= 0 || reddito > 20_000) return 0
  const pct = reddito <= 8_500 ? 7.1 : reddito <= 15_000 ? 5.3 : 4.8
  return (reddito * pct) / 100
}

/** Cuneo fiscale: ulteriore detrazione tra 20k e 40k */
export function detrazioneCuneo(reddito: number): number {
  if (reddito <= 20_000 || reddito > 40_000) return 0
  if (reddito <= 32_000) return 1_000
  return (1_000 * (40_000 - reddito)) / 8_000
}

export function detrazioneConiuge(reddito: number): number {
  if (reddito <= 15_000) return 800 - (110 * reddito) / 15_000
  if (reddito <= 40_000) {
    if (reddito > 29_000 && reddito <= 29_200) return 700
    if (reddito > 29_200 && reddito <= 34_700) return 710
    if (reddito > 34_700 && reddito <= 35_000) return 720
    if (reddito > 35_000 && reddito <= 35_100) return 710
    if (reddito > 35_100 && reddito <= 35_200) return 700
    return 690
  }
  if (reddito <= 80_000) return (690 * (80_000 - reddito)) / 40_000
  return 0
}

export function detrazioneFigli(reddito: number, figli: number, quota: 50 | 100): number {
  if (figli <= 0) return 0
  const soglia = 95_000 + 15_000 * (figli - 1)
  const coeff = Math.max(0, (soglia - reddito) / soglia)
  return 950 * figli * coeff * (quota / 100)
}

export function detrazioneAltriFamiliari(reddito: number, n: number): number {
  if (n <= 0) return 0
  return 750 * n * Math.max(0, (80_000 - reddito) / 80_000)
}

export function calcolaStipendio(input: InputStipendio): RisultatoStipendio {
  const ral = Math.max(0, input.ral || 0)
  const giorni = Math.min(365, Math.max(1, input.giorni || 365))
  const periodo = giorni / 365

  const inps = contributiInps(ral, input.apprendista)
  // Reddito di lavoro dipendente "pieno": i contributi INPS si pagano sempre su tutta la RAL
  const imponibile = Math.max(0, ral - inps)
  // Con il rientro dei cervelli solo una parte concorre al reddito complessivo
  const imponibileIrpef = redditoImponibileRientro(imponibile, input.rientro ?? 'no', input.regione)
  const quotaEsente = imponibile - imponibileIrpef

  // IRPEF, detrazioni lavoro (art. 13 TUIR) e familiari (art. 12) sul reddito complessivo, cioè ridotto
  const irpefLorda = impostaProgressiva(imponibileIrpef, IRPEF[input.anno ?? ANNO])
  const dLavoro = ral > 0 ? detrazioneLavoroDipendente(imponibileIrpef, input.contratto, giorni) : 0
  const dFamiliari =
    (input.coniugeACarico ? detrazioneConiuge(imponibileIrpef) : 0) +
    detrazioneFigli(imponibileIrpef, input.figli, input.quotaFigli) +
    detrazioneAltriFamiliari(imponibileIrpef, input.altriFamiliari)
  // Cuneo fiscale: le soglie guardano anche la quota esente (L. 207/2024 art. 1 c. 9)
  const dCuneo = detrazioneCuneo(imponibile)

  const irpefNetta = Math.max(0, irpefLorda - dLavoro - dFamiliari - dCuneo)

  // Trattamento integrativo (ex bonus 100 €). La soglia di reddito include la quota esente
  // del rientro dei cervelli (istruzioni 730/2026); imposta e detrazioni restano quelle effettive.
  let ti = 0
  if (input.includiTrattamentoIntegrativo && ral > 0) {
    if (imponibile <= 15_000) {
      if (irpefLorda > dLavoro - 75 * periodo) ti = 1_200 * periodo
    } else if (imponibile <= 28_000) {
      const eccedenza = dLavoro + dFamiliari - irpefLorda
      if (eccedenza > 0) ti = Math.min(1_200, eccedenza)
    }
  }

  // Le addizionali si pagano solo se c'è IRPEF netta dovuta, sulla stessa base dell'IRPEF
  const regione = REGIONI[input.regione] ?? REGIONI.lombardia
  const addReg = irpefNetta > 0 ? addizionaleRegionale(imponibileIrpef, regione) : 0
  const addCom = irpefNetta > 0 ? (imponibileIrpef * Math.max(0, input.addizionaleComunale)) / 100 : 0

  // Somma esente del cuneo: soglia e percentuale sul reddito pieno, applicata alla sola quota
  // imponibile (circ. Agenzia Entrate 4/E 2025, esempio 3)
  const bonusCuneo = sommaEsenteCuneo(imponibile) * (imponibile > 0 ? imponibileIrpef / imponibile : 0)
  const welfare = Math.max(0, input.welfare || 0)
  const trattenute = inps + irpefNetta + addReg + addCom
  const nettoAnnuo = ral - trattenute + ti + bonusCuneo + welfare
  const mensilita = input.mensilita > 0 ? input.mensilita : 13

  return {
    ral,
    contributiInps: round2(inps),
    imponibile: round2(imponibile),
    quotaEsenteRientro: round2(quotaEsente),
    imponibileIrpef: round2(imponibileIrpef),
    irpefLorda: round2(irpefLorda),
    detrazioneLavoro: round2(dLavoro),
    detrazioniFamiliari: round2(dFamiliari),
    detrazioneCuneo: round2(dCuneo),
    irpefNetta: round2(irpefNetta),
    addizionaleRegionale: round2(addReg),
    addizionaleComunale: round2(addCom),
    trattamentoIntegrativo: round2(ti),
    bonusCuneo: round2(bonusCuneo),
    welfare: round2(welfare),
    nettoAnnuo: round2(nettoAnnuo),
    nettoMensile: round2(nettoAnnuo / mensilita),
    trattenute: round2(trattenute),
  }
}

/**
 * Calcolo inverso: trova la RAL che produce il netto mensile desiderato
 * (ricerca binaria: il netto cresce con la RAL quasi ovunque).
 */
export function ralDaNettoMensile(nettoMensile: number, base: Omit<InputStipendio, 'ral'>): number {
  if (nettoMensile <= 0) return 0
  let lo = 0
  let hi = 2_000_000
  for (let i = 0; i < 60; i++) {
    const mid = (lo + hi) / 2
    const r = calcolaStipendio({ ...base, ral: mid })
    if (r.nettoMensile < nettoMensile) lo = mid
    else hi = mid
  }
  return Math.round(hi)
}
