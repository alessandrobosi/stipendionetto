/** [limite superiore dello scaglione in €, aliquota in %] */
export type Scaglione = [number, number]

export interface Regione {
  nome: string
  scaglioni: Scaglione[]
}

const INF = Infinity

/**
 * Addizionali regionali IRPEF: valori INDICATIVI, da verificare ogni anno sul sito
 * del MEF (Dipartimento Finanze → addizionale regionale) prima di andare in produzione.
 * Alcune regioni prevedono detrazioni o esenzioni specifiche non modellate qui.
 */
export const REGIONI: Record<string, Regione> = {
  abruzzo: { nome: 'Abruzzo', scaglioni: [[28_000, 1.67], [50_000, 2.87], [INF, 3.33]] },
  basilicata: { nome: 'Basilicata', scaglioni: [[55_000, 1.23], [75_000, 1.73], [INF, 2.33]] },
  bolzano: { nome: 'Bolzano (P.A.)', scaglioni: [[35_000, 0], [75_000, 1.23], [INF, 1.73]] },
  calabria: { nome: 'Calabria', scaglioni: [[INF, 1.73]] },
  campania: { nome: 'Campania', scaglioni: [[15_000, 1.73], [28_000, 1.93], [50_000, 2.13], [INF, 2.33]] },
  emilia: { nome: 'Emilia-Romagna', scaglioni: [[15_000, 1.33], [28_000, 1.93], [50_000, 2.27], [INF, 2.33]] },
  friuli: { nome: 'Friuli-Venezia Giulia', scaglioni: [[15_000, 0.7], [INF, 1.23]] },
  lazio: { nome: 'Lazio', scaglioni: [[28_000, 1.73], [INF, 3.33]] },
  liguria: { nome: 'Liguria', scaglioni: [[15_000, 1.23], [28_000, 1.79], [50_000, 2.31], [INF, 2.33]] },
  lombardia: { nome: 'Lombardia', scaglioni: [[15_000, 1.23], [28_000, 1.58], [50_000, 1.72], [INF, 1.73]] },
  marche: { nome: 'Marche', scaglioni: [[15_000, 1.23], [28_000, 1.53], [50_000, 1.7], [INF, 1.73]] },
  molise: { nome: 'Molise', scaglioni: [[15_000, 2.03], [28_000, 2.23], [50_000, 2.63], [INF, 3.33]] },
  piemonte: { nome: 'Piemonte', scaglioni: [[15_000, 1.62], [28_000, 2.13], [50_000, 2.75], [INF, 3.33]] },
  puglia: { nome: 'Puglia', scaglioni: [[15_000, 1.33], [28_000, 1.43], [50_000, 1.71], [INF, 1.73]] },
  sardegna: { nome: 'Sardegna', scaglioni: [[INF, 1.23]] },
  sicilia: { nome: 'Sicilia', scaglioni: [[INF, 1.23]] },
  toscana: { nome: 'Toscana', scaglioni: [[15_000, 1.42], [28_000, 1.43], [50_000, 3.32], [INF, 3.33]] },
  trento: { nome: 'Trento (P.A.)', scaglioni: [[INF, 1.23]] },
  umbria: { nome: 'Umbria', scaglioni: [[15_000, 1.23], [28_000, 1.62], [50_000, 1.67], [INF, 1.83]] },
  valledaosta: { nome: "Valle d'Aosta", scaglioni: [[INF, 1.23]] },
  veneto: { nome: 'Veneto', scaglioni: [[INF, 1.23]] },
}

export const REGIONI_ORDINATE = Object.entries(REGIONI)
  .map(([id, r]) => ({ id, nome: r.nome }))
  .sort((a, b) => a.nome.localeCompare(b.nome, 'it'))
