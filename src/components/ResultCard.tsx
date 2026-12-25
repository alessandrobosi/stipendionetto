import { useState } from 'react'
import type { Anno, RisultatoStipendio } from '../lib/stipendio'
import { formatEuro, formatPercent } from '../lib/format'
import { useAnimatedNumber } from '../hooks/useAnimatedNumber'
import type { Modalita } from './CalculatorForm'
import { PATH_METODO } from '../lib/classifica'
import { useT, type Testi } from '../i18n'

interface Props {
  risultato: RisultatoStipendio
  mensilita: number
  modalita: Modalita
  anno: Anno
}

function Riga({ label, valore, segno }: { label: string; valore: number; segno: '−' | '+' }) {
  if (valore <= 0) return null
  return (
    <li className="flex items-baseline gap-2 py-2">
      <span className="text-ink/75">{label}</span>
      <span className="flex-1 translate-y-[-3px] border-b border-dotted border-ink/25" aria-hidden />
      <span className="font-semibold whitespace-nowrap tabular-nums">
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
      className="rounded-md bg-ink px-4 py-3 text-sm font-semibold text-paper transition hover:bg-ink/85 active:translate-y-px"
    >
      {stato === 'copiato' ? t.risultato.copiato : t.risultato.condividi}
    </button>
  )
}

export function ResultCard({ risultato: r, mensilita, modalita, anno }: Props) {
  const t = useT()
  const inverso = modalita === 'netto'
  const principaleAnimato = useAnimatedNumber(inverso ? r.ral : r.nettoMensile)
  const quotaTua = r.ral > 0 ? (r.nettoAnnuo / r.ral) * 100 : 0
  const addizionali = r.addizionaleRegionale + r.addizionaleComunale
  const bonus = r.trattamentoIntegrativo + r.bonusCuneo

  return (
    <section id="risultato" aria-live="polite" aria-label={t.risultato.aria} className="lg:sticky lg:top-6">
      {/* Scontrino: carta chiara, cifre in monospazio */}
      <div className="rounded-xl bg-paper p-6 text-ink md:p-8">
        <p className="font-display text-xs tracking-wider text-ink/60 uppercase">
          {inverso ? t.risultato.titoloRal : t.risultato.titoloNetto}
        </p>
        <p className="mt-3 font-display text-5xl leading-none font-semibold tracking-tighter tabular-nums md:text-6xl">
          {formatEuro(principaleAnimato)}
        </p>
        <p className="mt-3 text-sm text-ink/65">
          {inverso ? t.risultato.sottoRal(formatEuro(r.nettoMensile), mensilita) : t.risultato.sottoNetto(formatEuro(r.nettoAnnuo), mensilita)}
        </p>
        {inverso && r.ral > 0 && (
          <p className="mt-4 border-l-2 border-ink pl-3 text-sm font-medium">
            {t.risultato.consiglio(formatEuro(Math.ceil(r.ral / 1_000) * 1_000))}
          </p>
        )}

        {r.ral > 0 && (
          <div className="mt-6">
            <div className="mb-2 flex justify-between text-xs text-ink/60">
              <span>{t.risultato.tiResta}</span>
              <span className="font-display font-semibold text-ink">{t.risultato.delLordo(formatPercent(quotaTua))}</span>
            </div>
            <div className="h-2 overflow-hidden rounded-sm bg-ink/10">
              <div
                className="h-full bg-ink transition-[width] duration-500"
                style={{ width: `${Math.min(100, quotaTua)}%` }}
              />
            </div>
          </div>
        )}

        <ul className="mt-6 border-t border-dashed border-ink/25 font-display text-[0.8125rem]">
          <li className="flex items-baseline gap-2 py-2">
            <span>{t.risultato.ral}</span>
            <span className="flex-1 translate-y-[-3px] border-b border-dotted border-ink/25" aria-hidden />
            <span className="font-semibold tabular-nums">{formatEuro(r.ral)}</span>
          </li>
          <Riga label={t.risultato.inps} valore={r.contributiInps} segno="−" />
          <Riga label={t.risultato.irpef} valore={r.irpefNetta} segno="−" />
          <Riga label={t.risultato.addizionali} valore={addizionali} segno="−" />
          <Riga label={t.risultato.bonus} valore={bonus} segno="+" />
          <Riga label={t.risultato.welfare} valore={r.welfare} segno="+" />
        </ul>

        <div className="mt-6 grid grid-cols-2 gap-3">
          <BottoneCondividi testo={testoCondivisione(t, r, mensilita, inverso)} />
          <a
            href="#dettaglio"
            className="rounded-md border border-ink/25 px-4 py-3 text-center text-sm font-semibold transition hover:border-ink"
          >
            {t.risultato.dettaglio}
          </a>
        </div>

        <p className="mt-5 border-t border-dashed border-ink/25 pt-4 text-xs leading-relaxed text-ink/55">
          {t.risultato.disclaimer(anno)}{' '}
          <a href={PATH_METODO} data-ev-nome="metodo" className="font-medium text-ink/75 underline underline-offset-2 hover:text-ink">{t.footer.metodo}</a>
        </p>
      </div>
    </section>
  )
}
