import type { Anno, RisultatoStipendio } from '../lib/stipendio'
import { taxFreedomDay } from '../lib/vibe'
import { formatEuroCent, formatNumero, localeCorrente } from '../lib/format'
import { useT } from '../i18n'

/** Ore lavorate in un anno full time (40h × ~43 settimane al netto di ferie e festività) */
const ORE_ANNUE = 1_720
const GIORNI_LAVORATIVI = 220

/** Prezzi medi indicativi in Italia */
const EQUIVALENTI = [1.3, 7, 8.5, 13.99]

export function VibeCheck({ risultato: r, mensilita, anno }: { risultato: RisultatoStipendio; mensilita: number; anno: Anno }) {
  const t = useT()
  const v = t.vibe
  const data = new Intl.DateTimeFormat(localeCorrente(), { day: 'numeric', month: 'long', timeZone: 'UTC' })
  const orario = r.nettoAnnuo / ORE_ANNUE
  const giornaliero = r.nettoAnnuo / GIORNI_LAVORATIVI
  const freedom = taxFreedomDay(r, anno)
  const nettoMese = r.nettoMensile

  return (
    <section id="vibe-check" aria-labelledby="titolo-vibe" className="mx-auto max-w-6xl px-5 pb-20">
      <h2 id="titolo-vibe" className="text-4xl md:text-5xl">
        {v.titolo}
      </h2>
      <p className="mt-2 text-muted">{v.sottotitolo}</p>

      <dl className="mt-8 grid border-y border-line md:grid-cols-3 md:divide-x md:divide-line">
        <div className="py-6 md:pr-6">
          <dt className="text-sm text-muted">{v.oraria}</dt>
          <dd className="mt-2 font-display text-4xl font-semibold tracking-tight tabular-nums">{formatEuroCent(orario)}</dd>
          <dd className="mt-1 text-xs text-muted">{v.oreNota(formatNumero(ORE_ANNUE))}</dd>
        </div>
        <div className="border-t border-line py-6 md:border-t-0 md:px-6">
          <dt className="text-sm text-muted">{v.giornaliera}</dt>
          <dd className="mt-2 font-display text-4xl font-semibold tracking-tight tabular-nums">{formatEuroCent(giornaliero)}</dd>
          <dd className="mt-1 text-xs text-muted">{v.giorniNota(GIORNI_LAVORATIVI)}</dd>
        </div>
        <div className="border-t border-line py-6 md:border-t-0 md:pl-6">
          <dt className="text-sm text-muted">{v.freedom}</dt>
          <dd className="mt-2 font-display text-4xl font-semibold tracking-tight text-coral">{freedom ? data.format(freedom) : '—'}</dd>
          <dd className="mt-1 text-xs text-muted">{v.freedomNota}</dd>
        </div>
      </dl>

      <div className="mt-10 grid gap-6 md:grid-cols-[1fr_1.4fr] md:gap-10">
        <p className="text-paper/80">
          {v.permetti(formatEuroCent(nettoMese), mensilita)}
        </p>
        <div>
          <ul className="divide-y divide-line border-y border-line">
            {EQUIVALENTI.map((prezzo, i) => (
              <li key={prezzo} className="flex items-baseline justify-between gap-4 py-3">
                <span className="text-paper/80">{v.equivalenti[i]}</span>
                <span className="font-display text-2xl font-semibold tabular-nums">{formatNumero(Math.floor(nettoMese / prezzo))}</span>
              </li>
            ))}
          </ul>
          <p className="mt-3 text-xs text-muted">{v.notaPrezzi}</p>
        </div>
      </div>
    </section>
  )
}
