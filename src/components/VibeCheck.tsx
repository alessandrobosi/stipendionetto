import type { RisultatoStipendio } from '../lib/stipendio'
import { taxFreedomDay } from '../lib/vibe'
import { formatEuroCent, formatNumero } from '../lib/format'

/** Ore lavorate in un anno full time (40h × ~43 settimane al netto di ferie e festività) */
const ORE_ANNUE = 1_720
const GIORNI_LAVORATIVI = 220

/** Prezzi medi indicativi in Italia */
const EQUIVALENTI = [
  { emoji: '☕', label: 'caffè al bar', prezzo: 1.3 },
  { emoji: '🍹', label: 'spritz', prezzo: 7 },
  { emoji: '🍕', label: 'pizze margherita', prezzo: 8.5 },
  { emoji: '📺', label: 'mesi di streaming', prezzo: 13.99 },
]

const dataIt = new Intl.DateTimeFormat('it-IT', { day: 'numeric', month: 'long', timeZone: 'UTC' })

export function VibeCheck({ risultato: r, mensilita }: { risultato: RisultatoStipendio; mensilita: number }) {
  const orario = r.nettoAnnuo / ORE_ANNUE
  const giornaliero = r.nettoAnnuo / GIORNI_LAVORATIVI
  const freedom = taxFreedomDay(r)
  const nettoMese = r.nettoMensile

  return (
    <section id="vibe-check" aria-labelledby="titolo-vibe" className="mx-auto max-w-6xl px-5 pb-20">
      <h2 id="titolo-vibe" className="text-3xl font-bold tracking-tight md:text-4xl">
        Vibe check del tuo stipendio ✨
      </h2>
      <p className="mt-2 text-muted">Il tuo netto tradotto in cose che capiamo tutti.</p>

      <div className="mt-8 grid gap-4 md:grid-cols-3">
        <div className="glass p-6">
          <p className="text-sm text-muted">Paga oraria netta ⏱️</p>
          <p className="mt-2 font-display text-4xl font-bold text-lime tabular-nums">{formatEuroCent(orario)}</p>
          <p className="mt-1 text-xs text-muted">su circa {formatNumero(ORE_ANNUE)} ore lavorate l'anno</p>
        </div>
        <div className="glass p-6">
          <p className="text-sm text-muted">Ogni giorno di lavoro 📅</p>
          <p className="mt-2 font-display text-4xl font-bold text-cyan tabular-nums">{formatEuroCent(giornaliero)}</p>
          <p className="mt-1 text-xs text-muted">su {GIORNI_LAVORATIVI} giorni lavorativi</p>
        </div>
        <div className="glass relative overflow-hidden p-6">
          <div className="absolute -top-10 -right-10 h-32 w-32 rounded-full bg-pink/30 blur-3xl" aria-hidden />
          <p className="text-sm text-muted">Il tuo Tax Freedom Day 🗓️</p>
          <p className="mt-2 font-display text-4xl font-bold text-pink">{freedom ? dataIt.format(freedom) : '—'}</p>
          <p className="mt-1 text-xs text-muted">fino a quel giorno lavori per pagare tasse e contributi</p>
        </div>
      </div>

      <div className="glass mt-4 p-6">
        <p className="text-sm text-muted">
          Con <span className="font-semibold text-white">{formatEuroCent(nettoMese)}</span> al mese ({mensilita} mensilità) ti puoi permettere…
        </p>
        <ul className="mt-5 grid grid-cols-2 gap-4 md:grid-cols-4">
          {EQUIVALENTI.map((e) => (
            <li key={e.label} className="rounded-2xl border border-line bg-white/[0.03] p-4 text-center transition hover:-translate-y-1 hover:border-lime/50">
              <span className="block text-4xl" aria-hidden>
                {e.emoji}
              </span>
              <span className="mt-2 block font-display text-2xl font-bold tabular-nums">{formatNumero(Math.floor(nettoMese / e.prezzo))}</span>
              <span className="block text-xs text-muted">{e.label}</span>
            </li>
          ))}
        </ul>
        <p className="mt-4 text-xs text-muted">Prezzi medi indicativi. Sì, lo sappiamo: l'affitto se ne mangia metà 🫠</p>
      </div>
    </section>
  )
}
