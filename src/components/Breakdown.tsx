import { useState } from 'react'
import type { InputStipendio, RisultatoStipendio } from '../lib/stipendio'
import { ANNO, INPS, IRPEF } from '../lib/stipendio'
import { REGIONI } from '../lib/regioni'
import { quotaTassataRientro } from '../lib/rientro'
import { formatEuro, formatEuroCent, formatNumero, formatPercent } from '../lib/format'
import { useT } from '../i18n'

interface Props {
  risultato: RisultatoStipendio
  input: InputStipendio
}

interface Fetta {
  label: string
  valore: number
  colore: string
  classe: string
}

/** Ciambella SVG: ogni fetta è un arco di cerchio con stroke-dasharray */
function Ciambella({ fette, centro, sottotitolo }: { fette: Fetta[]; centro: string; sottotitolo: string }) {
  const t = useT()
  const totale = fette.reduce((s, f) => s + f.valore, 0)
  const r = 70
  const circonferenza = 2 * Math.PI * r
  const gap = totale > 0 ? 3 : 0
  // Inizio di ogni fetta lungo la circonferenza
  const inizi = fette.map((_, i) => fette.slice(0, i).reduce((acc, f) => acc + (totale > 0 ? (f.valore / totale) * circonferenza : 0), 0))

  return (
    <svg viewBox="0 0 200 200" className="mx-auto w-full max-w-64" role="img" aria-label={t.dettaglio.ciambellaAria}>
      <circle cx="100" cy="100" r={r} fill="none" stroke="#ffffff12" strokeWidth="22" />
      {totale > 0 &&
        fette.map((f, i) => {
          const lunghezza = (f.valore / totale) * circonferenza
          const segmento = Math.max(0, lunghezza - gap)
          return (
            <circle
              key={f.label}
              cx="100"
              cy="100"
              r={r}
              fill="none"
              stroke={f.colore}
              strokeWidth="22"
              strokeDasharray={`${segmento} ${circonferenza - segmento}`}
              strokeDashoffset={-inizi[i]}
              transform="rotate(-90 100 100)"
              style={{ transition: 'stroke-dasharray 500ms ease, stroke-dashoffset 500ms ease' }}
            />
          )
        })}
      <text x="100" y="96" textAnchor="middle" className="fill-paper font-display" fontSize="26" fontWeight="700">
        {centro}
      </text>
      <text x="100" y="118" textAnchor="middle" className="fill-muted" fontSize="11">
        {sottotitolo}
      </text>
    </svg>
  )
}

type TipoRiga = 'base' | 'meno' | 'piu' | 'totale' | 'info'

function RigaFlusso({ label, valore, tipo, nota }: { label: string; valore: number; tipo: TipoRiga; nota?: string }) {
  const segno = tipo === 'meno' ? '−' : tipo === 'piu' ? '+' : tipo === 'totale' ? '=' : ''
  const coloreValore =
    tipo === 'piu' ? 'text-lime' : tipo === 'meno' ? 'text-coral' : tipo === 'totale' ? 'text-paper' : 'text-paper/70'
  return (
    <li
      className={`flex items-start justify-between gap-4 py-2.5 ${
        tipo === 'totale' ? 'perforato mt-1 px-3 pt-3 font-semibold' : 'px-3'
      }`}
    >
      <span className="text-sm">
        <span className={tipo === 'info' ? 'text-paper/60' : 'text-paper/90'}>{label}</span>
        {nota && <span className="block text-xs text-muted">{nota}</span>}
      </span>
      <span className={`shrink-0 font-display tabular-nums ${coloreValore}`}>
        {segno && <span className="mr-1">{segno}</span>}
        {formatEuroCent(valore)}
      </span>
    </li>
  )
}

export function Breakdown({ risultato: r, input }: Props) {
  const [vista, setVista] = useState<'ciambella' | 'flusso'>('ciambella')
  const t = useT()
  const d = t.dettaglio
  const addizionali = r.addizionaleRegionale + r.addizionaleComunale
  const nettoSenzaWelfare = r.nettoAnnuo - r.welfare

  const fette: Fetta[] = [
    { label: d.nettoPerTe, valore: Math.max(0, nettoSenzaWelfare), colore: '#c6ff3d', classe: 'bg-lime' },
    { label: d.inps, valore: r.contributiInps, colore: '#cfc8b8', classe: 'bg-sand' },
    { label: d.irpef, valore: r.irpefNetta, colore: '#ff6a4d', classe: 'bg-coral' },
    { label: d.addizionali, valore: addizionali, colore: '#6f6c64', classe: 'bg-stone' },
  ]
  const totale = fette.reduce((s, f) => s + f.valore, 0)
  const quotaNetto = totale > 0 ? (fette[0].valore / totale) * 100 : 0
  const aliquotaInps = input.apprendista ? INPS.aliquotaApprendista : INPS.aliquota
  const regione = REGIONI[input.regione]?.nome ?? ''

  const tabClass = (attiva: boolean) =>
    `rounded-md px-4 py-2 text-sm font-semibold transition ${attiva ? 'bg-paper text-ink' : 'text-paper/70 hover:text-paper'}`

  return (
    <section id="dettaglio" aria-labelledby="titolo-dettaglio" className="mx-auto max-w-6xl px-5 pb-20">
      <div className="mb-6 flex flex-wrap items-end justify-between gap-4">
        <div>
          <h2 id="titolo-dettaglio" className="text-4xl md:text-5xl">
            {d.titolo}
          </h2>
          <p className="mt-2 text-muted">{d.sottotitolo}</p>
        </div>
        <div role="tablist" aria-label={d.tabsAria} className="flex rounded-lg border border-line bg-white/5 p-1">
          <button role="tab" aria-selected={vista === 'ciambella'} className={tabClass(vista === 'ciambella')} onClick={() => setVista('ciambella')}>
            {d.grafico}
          </button>
          <button role="tab" aria-selected={vista === 'flusso'} className={tabClass(vista === 'flusso')} onClick={() => setVista('flusso')}>
            {d.passoPasso}
          </button>
        </div>
      </div>

      {vista === 'ciambella' ? (
        <div className="glass grid items-center gap-8 p-6 md:grid-cols-2 md:p-10">
          <Ciambella fette={fette} centro={formatPercent(quotaNetto)} sottotitolo={d.restaATe} />
          <ul className="divide-y divide-line border-y border-line">
            {fette.map((f) => (
              <li key={f.label} className="flex items-center justify-between gap-4 py-3.5">
                <span className="flex items-center gap-3">
                  <span className={`h-3 w-3 rounded-sm ${f.classe}`} aria-hidden />
                  <span className="font-medium">{f.label}</span>
                </span>
                <span className="text-right">
                  <span className="block font-display font-semibold tabular-nums">{formatEuro(f.valore)}</span>
                  <span className="block text-xs text-muted">
                    {totale > 0 ? formatPercent((f.valore / totale) * 100) : '0%'} · {formatEuro(f.valore / input.mensilita)}{d.alMese}
                  </span>
                </span>
              </li>
            ))}
          </ul>
        </div>
      ) : (
        <div className="glass p-4 md:p-8">
          <ol className="space-y-0.5">
            <RigaFlusso tipo="base" label={d.ral} valore={r.ral} />
            <RigaFlusso
              tipo="meno"
              label={d.inpsCarico}
              nota={d.inpsNota(formatPercent(aliquotaInps), r.ral > INPS.sogliaAggiuntiva ? formatEuro(INPS.sogliaAggiuntiva) : null)}
              valore={r.contributiInps}
            />
            <RigaFlusso tipo="totale" label={d.imponibile} valore={r.imponibile} />
            {r.quotaEsenteRientro > 0 && (
              <>
                <RigaFlusso
                  tipo="meno"
                  label={d.quotaRientro}
                  nota={d.quotaRientroNota(quotaTassataRientro(input.rientro, input.regione))}
                  valore={r.quotaEsenteRientro}
                />
                <RigaFlusso tipo="totale" label={d.imponibileIrpef} valore={r.imponibileIrpef} />
              </>
            )}
            <RigaFlusso tipo="info" label={d.irpefLorda} nota={d.irpefLordaNota(formatNumero(IRPEF[input.anno ?? ANNO][1][0]))} valore={r.irpefLorda} />
            <RigaFlusso tipo="info" label={d.detrazioneLavoro} valore={r.detrazioneLavoro} />
            {r.detrazioniFamiliari > 0 && <RigaFlusso tipo="info" label={d.detrazioniFamiliari} valore={r.detrazioniFamiliari} />}
            {r.detrazioneCuneo > 0 && <RigaFlusso tipo="info" label={d.detrazioneCuneo} nota={d.detrazioneCuneoNota} valore={r.detrazioneCuneo} />}
            <RigaFlusso tipo="meno" label={d.irpefNetta} nota={d.irpefNettaNota} valore={r.irpefNetta} />
            <RigaFlusso tipo="meno" label={d.addRegionale(regione)} valore={r.addizionaleRegionale} />
            <RigaFlusso tipo="meno" label={d.addComunale} nota={d.addComunaleNota(formatPercent(input.addizionaleComunale))} valore={r.addizionaleComunale} />
            {r.trattamentoIntegrativo > 0 && <RigaFlusso tipo="piu" label={d.trattamento} nota={d.trattamentoNota} valore={r.trattamentoIntegrativo} />}
            {r.bonusCuneo > 0 && <RigaFlusso tipo="piu" label={d.sommaEsente} nota={d.sommaEsenteNota} valore={r.bonusCuneo} />}
            {r.welfare > 0 && <RigaFlusso tipo="piu" label={d.welfare} valore={r.welfare} />}
            <RigaFlusso tipo="totale" label={d.nettoAnnuo} valore={r.nettoAnnuo} />
            <RigaFlusso tipo="totale" label={d.nettoMensile(input.mensilita)} valore={r.nettoMensile} />
          </ol>
          {r.irpefNetta === 0 && r.ral > 0 && (
            <p className="mt-4 border-l-2 border-lime pl-4 py-1 text-sm text-lime">
              {d.sottoSoglia}
            </p>
          )}
        </div>
      )}
    </section>
  )
}
