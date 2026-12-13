import { useMemo } from 'react'
import type { InputStipendio } from '../lib/stipendio'
import { calcolaStipendio } from '../lib/stipendio'
import { REGIONI } from '../lib/regioni'
import { formatEuro, formatPercent } from '../lib/format'
import { RAL_PAGINE } from '../lib/pagine'
import { ANNO } from '../lib/stipendio'
import { useLingua, useT } from '../i18n'
import { pathRalPer } from '../i18n/percorsi'

const RAL_TABELLA = [
  15_000, 18_000, 20_000, 22_000, 24_000, 25_000, 26_000, 28_000, 30_000, 32_000, 35_000, 38_000, 40_000, 45_000, 50_000, 55_000,
  60_000, 70_000, 80_000, 90_000, 100_000,
]

interface Props {
  input: InputStipendio
  ralAttuale: number
  onSeleziona: (ral: number) => void
}

export function RalTable({ input, ralAttuale, onSeleziona }: Props) {
  const righe = useMemo(() => RAL_TABELLA.map((ral) => calcolaStipendio({ ...input, ral })), [input])
  const regione = REGIONI[input.regione]?.nome ?? ''
  const t = useT()
  const lingua = useLingua()
  const tb = t.tabella

  return (
    <section id="tabella" aria-labelledby="titolo-tabella" className="mx-auto max-w-6xl px-5 pb-20">
      <h2 id="titolo-tabella" className="text-3xl font-bold tracking-tight md:text-4xl">
        {tb.titolo(ANNO)}
      </h2>
      <p className="mt-2 text-muted">
        {tb.sottotitolo(regione, input.mensilita, input.contratto === 'determinato' ? t.form.determinato : t.form.indeterminato)}
      </p>

      <div className="glass mt-8 overflow-x-auto">
        <table className="w-full min-w-[34rem] text-left">
          <caption className="sr-only">{tb.caption}</caption>
          <thead>
            <tr className="border-b border-line text-xs tracking-wide text-muted uppercase">
              <th scope="col" className="px-5 py-4 font-medium">{tb.ral}</th>
              <th scope="col" className="px-5 py-4 font-medium">{tb.nettoMese}</th>
              <th scope="col" className="px-5 py-4 font-medium">{tb.nettoAnno}</th>
              <th scope="col" className="px-5 py-4 font-medium">{tb.tiResta}</th>
              <th scope="col" className="px-5 py-4 font-medium"><span className="sr-only">{tb.dettaglio}</span></th>
            </tr>
          </thead>
          <tbody>
            {righe.map((r) => {
              const attiva = Math.round(ralAttuale) === r.ral
              return (
                <tr
                  key={r.ral}
                  onClick={() => onSeleziona(r.ral)}
                  className={`cursor-pointer border-b border-line/50 transition last:border-0 ${attiva ? 'bg-lime/10' : 'hover:bg-white/[0.04]'}`}
                >
                  <th scope="row" className="px-5 py-3.5 font-display font-bold tabular-nums">
                    <button type="button" className="text-left hover:text-lime focus-visible:text-lime focus-visible:outline-none" aria-label={tb.calcolaCon(formatEuro(r.ral))}>
                      {formatEuro(r.ral)}
                    </button>
                  </th>
                  <td className={`px-5 py-3.5 font-display font-bold tabular-nums ${attiva ? 'text-lime' : ''}`}>{formatEuro(r.nettoMensile)}</td>
                  <td className="px-5 py-3.5 tabular-nums text-white/80">{formatEuro(r.nettoAnnuo)}</td>
                  <td className="px-5 py-3.5 text-sm text-muted tabular-nums">{formatPercent((r.nettoAnnuo / r.ral) * 100)}</td>
                  <td className="px-5 py-3.5 text-right text-sm">
                    {RAL_PAGINE.includes(r.ral) && (
                      <a href={pathRalPer(lingua, r.ral)} onClick={(e) => e.stopPropagation()} className="whitespace-nowrap text-lime hover:underline">
                        {tb.linkDettaglio}
                      </a>
                    )}
                  </td>
                </tr>
              )
            })}
          </tbody>
        </table>
      </div>
    </section>
  )
}
