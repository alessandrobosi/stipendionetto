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
 * Fonti sulla quattordicesima (verificate a dicembre 2026):
 * - Informazione Fiscale, "A chi spetta la quattordicesima? I CCNL che la prevedono" (24/06/2026)
 * - LeggiOggi, "Quattordicesima dipendenti: in quali CCNL è prevista e quali no?"
 * - PMI.it, "Quattordicesima: i 10 settori che pagano la mensilità aggiuntiva" (2026)
 * - Cometa, scheda "I destinatari e i contributi" (fondo pensione metalmeccanici)
 * Sono inclusi solo i contratti su cui le fonti concordano. Credito e chimico restano fuori:
 * le fonti si contraddicono o la quattordicesima vale solo per alcuni sotto-settori.
 */

export type Ccnl =
  | 'no'
  | 'commercio'
  | 'turismo'
  | 'logistica'
  | 'studi'
  | 'multiservizi'
  | 'vigilanza'
  | 'alimentare'
  | 'farmacie'
  | 'metalmeccanico'
  | 'pubblico'
  | 'altro'

/** Mensilità previste dal CCNL; null = nessun valore fisso (si sceglie a mano) */
export const MENSILITA_CCNL: Record<Ccnl, number | null> = {
  no: null,
  commercio: 14,
  turismo: 14,
  logistica: 14,
  studi: 14,
  multiservizi: 14,
  vigilanza: 14,
  alimentare: 14,
  farmacie: 14,
  metalmeccanico: 13,
  pubblico: 13,
  altro: null,
}

export const CCNL: Ccnl[] = Object.keys(MENSILITA_CCNL) as Ccnl[]

/** Validazione dei valori in arrivo dall'URL */
export const isCcnl = (v: string | null): v is Ccnl => v !== null && (CCNL as string[]).includes(v)
