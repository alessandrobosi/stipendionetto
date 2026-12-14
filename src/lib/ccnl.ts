/**
 * Contratto collettivo nazionale di lavoro (CCNL), campo facoltativo.
 *
 * Nel calcolo il CCNL cambia una sola cosa certa: in quante mensilità si divide la RAL
 * (13 o 14). Il netto annuo resta uguale, cambia il netto di ogni busta paga.
 * Minimi tabellari, scatti, contributi ai fondi pensione e sanitari di categoria dipendono
 * dal livello e dall'azienda, quindi non sono stimati: il fondo pensione è facoltativo e si
 * calcola sui minimi contrattuali (es. Cometa: 1,2% a carico del lavoratore), il fondo
 * sanitario di solito è pagato dal datore ed è esente (art. 51 c. 2 lett. a TUIR).
 *
 * Fonti sulle mensilità (verificate a dicembre 2026), per lo più il testo dei CCNL riportato da
 * ilccnl.it e le schede di leggeinchiaro.it:
 * - 14: commercio, turismo, logistica, studi professionali, multiservizi, vigilanza, farmacie
 *   (Informazione Fiscale 24/06/2026, LeggiOggi, PMI.it); alimentare industria (art. 54);
 *   assicurazioni ANIA (art. 112); elettrico (art. 40); gas-acqua (art. 37).
 * - 13: metalmeccanico industria, gomma-plastica, grafica-editoria (LeggiOggi);
 *   credito ABI ("gratificazione di Natale" sulle voci pagate per tredici mensilità);
 *   chimico e chimico-farmaceutico (14ª solo lubrificanti e GPL); telecomunicazioni; tessile;
 *   sanità privata AIOP personale non medico (art. 66); pubblico impiego.
 * Esclusi: cooperative sociali (dal 2025 la 14ª vale mezza mensilità, 13,5 non è tra le scelte)
 * ed edilizia (13 per gli operai tramite Cassa Edile, premio annuo per gli impiegati); lavoro
 * domestico (colf e badanti: niente sostituto d'imposta e contributi orari, il calcolo non vale).
 */

export type Ccnl =
  | 'no'
  | 'commercio'
  | 'metalmeccanico'
  | 'bancario'
  | 'alimentare'
  | 'assicurazioni'
  | 'chimico'
  | 'elettrico'
  | 'farmacie'
  | 'gasAcqua'
  | 'gommaPlastica'
  | 'grafica'
  | 'logistica'
  | 'multiservizi'
  | 'pubblico'
  | 'sanitaPrivata'
  | 'studi'
  | 'telecomunicazioni'
  | 'tessile'
  | 'turismo'
  | 'vigilanza'
  | 'altro'

/** Mensilità previste dal CCNL, nell'ordine della tendina (i più diffusi in cima); null = si sceglie a mano */
export const MENSILITA_CCNL: Record<Ccnl, number | null> = {
  no: null,
  commercio: 14,
  metalmeccanico: 13,
  bancario: 13,
  alimentare: 14,
  assicurazioni: 14,
  chimico: 13,
  elettrico: 14,
  farmacie: 14,
  gasAcqua: 14,
  gommaPlastica: 13,
  grafica: 13,
  logistica: 14,
  multiservizi: 14,
  pubblico: 13,
  sanitaPrivata: 13,
  studi: 14,
  telecomunicazioni: 13,
  tessile: 13,
  turismo: 14,
  vigilanza: 14,
  altro: null,
}

export const CCNL: Ccnl[] = Object.keys(MENSILITA_CCNL) as Ccnl[]

/** Validazione dei valori in arrivo dall'URL */
export const isCcnl = (v: string | null): v is Ccnl => v !== null && (CCNL as string[]).includes(v)
