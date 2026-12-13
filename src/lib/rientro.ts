/**
 * Rientro dei cervelli: regime fiscale agevolato per i lavoratori impatriati.
 *
 * - Nuovo regime, trasferiti in Italia dal 2024 (art. 5 D.Lgs. 209/2023): il reddito di lavoro
 *   concorre all'IRPEF per il 50% (40% se ci si trasferisce con un figlio minorenne o ne nasce/si adotta
 *   uno durante il regime), entro 600.000 € l'anno; la parte oltre il tetto è tassata per intero.
 *   Dura 5 anni (anno del trasferimento + 4).
 * - Regime previgente, trasferiti fino al 2023 (art. 16 D.Lgs. 147/2015): concorre il 30%
 *   (10% con residenza in Abruzzo, Molise, Campania, Puglia, Basilicata, Calabria, Sardegna, Sicilia)
 *   per 5 anni; proroga per altri 5 anni al 50% con un figlio minorenne o casa acquistata in Italia
 *   (10% con almeno tre figli minorenni). Nessun tetto.
 *
 * Fonti: Agenzia delle Entrate, scheda "Lavoratori impatriati – nuovo regime" (agg. 11/03/2025);
 * L. 207/2024 art. 1 c. 9 (cuneo fiscale); istruzioni 730/2026 (trattamento integrativo).
 * I contributi INPS non cambiano: si pagano sulla retribuzione intera.
 */

export type RegimeRientro = 'no' | 'nuovo' | 'nuovoFigli' | 'previgente' | 'previgenteProroga' | 'previgenteProroga3'

export const REGIMI_RIENTRO: RegimeRientro[] = ['no', 'nuovo', 'nuovoFigli', 'previgente', 'previgenteProroga', 'previgenteProroga3']

/** Tetto annuo del reddito agevolato nel nuovo regime */
export const TETTO_RIENTRO = 600_000

/** Regioni del Mezzogiorno con esenzione al 90% nel regime previgente (art. 16 c. 5-bis D.Lgs. 147/2015) */
export const REGIONI_SUD_RIENTRO = ['abruzzo', 'molise', 'campania', 'puglia', 'basilicata', 'calabria', 'sardegna', 'sicilia']

/** Percentuale del reddito di lavoro che resta tassata (concorre al reddito complessivo) */
export function quotaTassataRientro(regime: RegimeRientro, regione: string): number {
  switch (regime) {
    case 'nuovo':
      return 50
    case 'nuovoFigli':
      return 40
    case 'previgente':
      return REGIONI_SUD_RIENTRO.includes(regione) ? 10 : 30
    case 'previgenteProroga':
      return 50
    case 'previgenteProroga3':
      return 10
    default:
      return 100
  }
}

/** Reddito di lavoro dipendente che concorre all'IRPEF dopo l'agevolazione */
export function redditoImponibileRientro(reddito: number, regime: RegimeRientro, regione: string): number {
  if (reddito <= 0) return 0
  const pct = quotaTassataRientro(regime, regione)
  if (pct >= 100) return reddito
  const conTetto = regime === 'nuovo' || regime === 'nuovoFigli'
  const agevolato = conTetto ? Math.min(reddito, TETTO_RIENTRO) : reddito
  return (agevolato * pct) / 100 + (reddito - agevolato)
}

/** Validazione dei valori in arrivo dall'URL */
export const isRegimeRientro = (v: string | null): v is RegimeRientro => v !== null && (REGIMI_RIENTRO as string[]).includes(v)
