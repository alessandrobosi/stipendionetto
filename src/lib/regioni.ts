/** [limite superiore dello scaglione in €, aliquota in %] */
export type Scaglione = [number, number]

export interface Regione {
  nome: string
  /** Scaglioni progressivi (l'aliquota si applica alla sola quota di reddito nello scaglione) */
  scaglioni: Scaglione[]
  /**
   * Regole speciali (aliquota sull'intero reddito, esenzioni, deduzioni o detrazioni
   * generali). Se presente sostituisce il calcolo per scaglioni.
   */
  calcola?: (imponibile: number) => number
}

const INF = Infinity

/** Imposta progressiva per scaglioni; le aliquote sono in percentuale */
export function impostaProgressiva(reddito: number, scaglioni: Scaglione[]): number {
  let imposta = 0
  let precedente = 0
  for (const [limite, aliquota] of scaglioni) {
    if (reddito <= precedente) break
    imposta += ((Math.min(reddito, limite) - precedente) * aliquota) / 100
    precedente = limite
  }
  return imposta
}

const pct = (reddito: number, aliquota: number) => (reddito * aliquota) / 100

const BOLZANO: Scaglione[] = [[50_000, 1.23], [INF, 1.73]]
const LAZIO: Scaglione[] = [[15_000, 1.73], [INF, 3.33]]
const UMBRIA: Scaglione[] = [[15_000, 1.73], [28_000, 3.02], [50_000, 3.12], [INF, 3.33]]

/**
 * Addizionali regionali IRPEF per il periodo d'imposta 2026.
 * Fonte: MEF, Dipartimento Finanze, "Addizionale regionale all'IRPEF", anno 2026
 * (www1.finanze.gov.it/.../addregirpef.php?reg=XX&anno=2026), riletto regione per regione il 25/12/2026.
 * Le detrazioni regionali per figli o disabilità non sono modellate.
 */
export const REGIONI: Record<string, Regione> = {
  abruzzo: { nome: 'Abruzzo', scaglioni: [[28_000, 1.67], [50_000, 2.87], [INF, 3.33]] },
  basilicata: { nome: 'Basilicata', scaglioni: [[INF, 1.23]] },
  bolzano: {
    nome: 'Bolzano (P.A.)',
    scaglioni: BOLZANO,
    // L.P. 9/1998 art. 21-sexiesdecies: detrazione di 430,50 € fino a 90.000 €; oltre 50.000 €
    // un'altra detrazione che cresce fino a 125 € (a 75.000 €) e resta anche sopra i 90.000 €
    calcola: (r) => {
      const base = r <= 90_000 ? 430.5 : 0
      const d = base + (r > 50_000 ? Math.min(125, (125 * (r - 50_000)) / 25_000) : 0)
      return Math.max(0, impostaProgressiva(r, BOLZANO) - d)
    },
  },
  calabria: { nome: 'Calabria', scaglioni: [[INF, 1.73]] },
  campania: { nome: 'Campania', scaglioni: [[15_000, 1.73], [28_000, 2.96], [50_000, 3.2], [INF, 3.33]] },
  emilia: { nome: 'Emilia-Romagna', scaglioni: [[15_000, 1.33], [28_000, 1.93], [50_000, 2.78], [INF, 3.33]] },
  friuli: {
    nome: 'Friuli-Venezia Giulia',
    scaglioni: [[INF, 1.23]],
    // 0,70% fino a 15.000 €; oltre, 1,23% sull'intero reddito
    calcola: (r) => pct(r, r <= 15_000 ? 0.7 : 1.23),
  },
  lazio: {
    nome: 'Lazio',
    scaglioni: LAZIO,
    // L.R. 20/2025: fino a 28.000 € aliquota 1,73% sull'intero reddito;
    // detrazione di 60 € tra 28.001 e 30.000 €
    calcola: (r) => {
      if (r <= 28_000) return pct(r, 1.73)
      const d = r <= 30_000 ? 60 : 0
      return Math.max(0, impostaProgressiva(r, LAZIO) - d)
    },
  },
  liguria: { nome: 'Liguria', scaglioni: [[28_000, 1.23], [50_000, 3.18], [INF, 3.23]] },
  lombardia: { nome: 'Lombardia', scaglioni: [[15_000, 1.23], [28_000, 1.58], [50_000, 1.72], [INF, 1.73]] },
  marche: { nome: 'Marche', scaglioni: [[15_000, 1.23], [28_000, 1.53], [50_000, 1.7], [INF, 1.73]] },
  molise: { nome: 'Molise', scaglioni: [[15_000, 2.03], [28_000, 2.23], [INF, 3.63]] },
  piemonte: { nome: 'Piemonte', scaglioni: [[15_000, 1.62], [28_000, 2.68], [50_000, 3.31], [INF, 3.33]] },
  puglia: { nome: 'Puglia', scaglioni: [[15_000, 1.33], [28_000, 2.13], [50_000, 3.23], [INF, 3.33]] },
  sardegna: { nome: 'Sardegna', scaglioni: [[INF, 1.23]] },
  sicilia: { nome: 'Sicilia', scaglioni: [[INF, 1.23]] },
  toscana: { nome: 'Toscana', scaglioni: [[15_000, 1.42], [28_000, 1.43], [50_000, 3.32], [INF, 3.33]] },
  trento: {
    nome: 'Trento (P.A.)',
    scaglioni: [[50_000, 1.23], [INF, 1.73]],
    // Deduzione di 30.000 € per imponibili fino a 30.000 €: di fatto esenti
    calcola: (r) => (r <= 30_000 ? 0 : impostaProgressiva(r, [[50_000, 1.23], [INF, 1.73]])),
  },
  umbria: {
    nome: 'Umbria',
    scaglioni: UMBRIA,
    // L.R. 2/2025: fino a 28.000 € niente maggiorazioni (resta l'1,23%);
    // detrazione di 150 € tra 28.001 e 50.000 €
    calcola: (r) => {
      if (r <= 28_000) return pct(r, 1.23)
      const d = r <= 50_000 ? 150 : 0
      return Math.max(0, impostaProgressiva(r, UMBRIA) - d)
    },
  },
  valledaosta: {
    nome: "Valle d'Aosta",
    scaglioni: [[INF, 1.23]],
    // Esenti i redditi fino a 15.000 €
    calcola: (r) => (r <= 15_000 ? 0 : pct(r, 1.23)),
  },
  veneto: { nome: 'Veneto', scaglioni: [[INF, 1.23]] },
}

export function addizionaleRegionale(imponibile: number, regione: Regione): number {
  return regione.calcola ? regione.calcola(imponibile) : impostaProgressiva(imponibile, regione.scaglioni)
}

export const REGIONI_ORDINATE = Object.entries(REGIONI)
  .map(([id, r]) => ({ id, nome: r.nome }))
  .sort((a, b) => a.nome.localeCompare(b.nome, 'it'))
