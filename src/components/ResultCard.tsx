import { useState } from 'react'
import type { RisultatoStipendio } from '../lib/stipendio'
import { formatEuro, formatPercent } from '../lib/format'
import { useAnimatedNumber } from '../hooks/useAnimatedNumber'
import type { Modalita } from './CalculatorForm'
import { useT, type Testi } from '../i18n'

interface Props {
  risultato: RisultatoStipendio
  mensilita: number
  modalita: Modalita
}

function Riga({ label, valore, segno, colore }: { label: string; valore: number; segno: '−' | '+'; colore: string }) {
  if (valore <= 0) return null
  return (
    <li className="flex items-center justify-between gap-4 py-2.5">
      <span className="flex items-center gap-2.5 text-sm text-white/80">
        <span className={`h-2.5 w-2.5 rounded-full ${colore}`} aria-hidden />
        {label}
      </span>
      <span className={`font-display font-bold whitespace-nowrap tabular-nums ${segno === '+' ? 'text-lime' : 'text-white'}`}>
        {segno} {formatEuro(valore)}
      </span>
    </li>
  )
}

function testoCondivisione(t: Testi, r: RisultatoStipendio, mensilita: number, inverso: boolean) {
  return inverso
    ? t.risultato.condividiTestoRal(formatEuro(r.nettoMensile), formatEuro(r.ral))
    : t.risultato.condividiTestoNetto(formatEuro(r.ral), formatEuro(r.nettoMensile), mensilita)
}

function BottoneCondividi({ testo }: { testo: string }) {
  const [stato, setStato] = useState<'idle' | 'copiato'>('idle')
  const t = useT()

  const condividi = async () => {
    const url = window.location.href
    try {
      if (navigator.share) {
        await navigator.share({ title: 'StipendioNetto', text: testo, url })
        return
      }
      await navigator.clipboard.writeText(`${testo} ${url}`)
      setStato('copiato')
      setTimeout(() => setStato('idle'), 2000)
    } catch {
      // Condivisione annullata dall'utente: niente da fare
    }
  }

  return (
    <button
      type="button"
      onClick={condividi}
      data-ev-nome="condividi"
      className="rounded-full bg-gradient-to-r from-lime to-cyan px-4 py-3 text-sm font-bold text-ink transition hover:brightness-110 active:scale-[0.98]"
    >
      {stato === 'copiato' ? t.risultato.copiato : t.risultato.condividi}
    </button>
  )
}

export function ResultCard({ risultato: r, mensilita, modalita }: Props) {
  const t = useT()
  const inverso = modalita === 'netto'
  const principaleAnimato = useAnimatedNumber(inverso ? r.ral : r.nettoMensile)
  const quotaTua = r.ral > 0 ? (r.nettoAnnuo / r.ral) * 100 : 0
  const addizionali = r.addizionaleRegionale + r.addizionaleComunale
  const bonus = r.trattamentoIntegrativo + r.bonusCuneo

  return (
    <section id="risultato" aria-live="polite" aria-label={t.risultato.aria} className="relative overflow-hidden rounded-3xl p-[1.5px] lg:sticky lg:top-6">
      {/* Bordo gradiente */}
      <div className="absolute inset-0 bg-gradient-to-br from-lime via-cyan to-pink opacity-80" aria-hidden />
      <div className="relative rounded-[calc(1.5rem-1.5px)] bg-surface/95 p-6 md:p-8">
        <p className="text-sm font-medium tracking-wide text-muted uppercase">
          {inverso ? t.risultato.titoloRal : t.risultato.titoloNetto}
        </p>
        <p className="mt-2 font-display text-5xl leading-none font-bold tracking-tight tabular-nums md:text-6xl">
          <span className="text-neon">{formatEuro(principaleAnimato)}</span>
        </p>
        <p className="mt-3 text-sm text-muted">
          {inverso ? t.risultato.sottoRal(formatEuro(r.nettoMensile), mensilita) : t.risultato.sottoNetto(formatEuro(r.nettoAnnuo), mensilita)}
        </p>
        {inverso && r.ral > 0 && (
          <p className="mt-3 inline-block rounded-full border border-pink/40 bg-pink/10 px-3 py-1 text-xs font-semibold text-pink">
            {t.risultato.consiglio(formatEuro(Math.ceil(r.ral / 1_000) * 1_000))}
          </p>
        )}

        {r.ral > 0 && (
          <div className="mt-6">
            <div className="mb-2 flex justify-between text-xs text-muted">
              <span>{t.risultato.tiResta}</span>
              <span className="font-semibold text-lime">{t.risultato.delLordo(formatPercent(quotaTua))}</span>
            </div>
            <div className="h-2.5 overflow-hidden rounded-full bg-white/10">
              <div
                className="h-full rounded-full bg-gradient-to-r from-lime to-cyan transition-[width] duration-500"
                style={{ width: `${Math.min(100, quotaTua)}%` }}
              />
            </div>
          </div>
        )}

        <ul className="mt-6 divide-y divide-line border-t border-line">
          <li className="flex items-center justify-between gap-4 py-2.5">
            <span className="text-sm text-white/80">{t.risultato.ral}</span>
            <span className="font-display font-bold tabular-nums">{formatEuro(r.ral)}</span>
          </li>
          <Riga label={t.risultato.inps} valore={r.contributiInps} segno="−" colore="bg-violet" />
          <Riga label={t.risultato.irpef} valore={r.irpefNetta} segno="−" colore="bg-pink" />
          <Riga label={t.risultato.addizionali} valore={addizionali} segno="−" colore="bg-cyan" />
          <Riga label={t.risultato.bonus} valore={bonus} segno="+" colore="bg-lime" />
          <Riga label={t.risultato.welfare} valore={r.welfare} segno="+" colore="bg-lime" />
        </ul>

        <div className="mt-6 grid grid-cols-2 gap-3">
          <BottoneCondividi testo={testoCondivisione(t, r, mensilita, inverso)} />
          <a
            href="#dettaglio"
            className="rounded-full border border-line px-4 py-3 text-center text-sm font-semibold text-white/85 transition hover:border-white/40 hover:text-white"
          >
            {t.risultato.dettaglio}
          </a>
        </div>

        <p className="mt-5 text-xs leading-relaxed text-muted">
          {t.risultato.disclaimer}
        </p>
      </div>
    </section>
  )
}
