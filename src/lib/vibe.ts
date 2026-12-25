import { ANNO, type RisultatoStipendio } from './stipendio'

/** Giorno dell'anno in cui hai finito di "lavorare per lo Stato" (tasse + contributi, al netto dei bonus). */
export function taxFreedomDay(r: RisultatoStipendio, anno: number = ANNO): Date | null {
  if (r.ral <= 0) return null
  const quotaTasse = Math.max(0, r.trattenute - r.trattamentoIntegrativo - r.bonusCuneo) / r.ral
  const giorni = Math.round(quotaTasse * 365)
  const d = new Date(Date.UTC(anno, 0, 1))
  d.setUTCDate(d.getUTCDate() + giorni)
  return d
}
