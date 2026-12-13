import { useState } from 'react'
import type { InputStipendio, RisultatoStipendio } from '../lib/stipendio'
import { INPS } from '../lib/stipendio'
import { REGIONI } from '../lib/regioni'
import { formatEuro, formatEuroCent, formatPercent } from '../lib/format'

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
  const totale = fette.reduce((s, f) => s + f.valore, 0)
  const r = 70
  const circonferenza = 2 * Math.PI * r
  const gap = totale > 0 ? 3 : 0
  // Inizio di ogni fetta lungo la circonferenza
  const inizi = fette.map((_, i) => fette.slice(0, i).reduce((acc, f) => acc + (totale > 0 ? (f.valore / totale) * circonferenza : 0), 0))

  return (
    <svg viewBox="0 0 200 200" className="mx-auto w-full max-w-64" role="img" aria-label="Ripartizione della RAL">
      <circle cx="100" cy="100" r={r} fill="none" stroke="#ffffff14" strokeWidth="22" />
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
      <text x="100" y="96" textAnchor="middle" className="fill-white font-display" fontSize="26" fontWeight="700">
        {centro}
      </text>
      <text x="100" y="118" textAnchor="middle" className="fill-[#a1a1b5]" fontSize="11">
        {sottotitolo}
      </text>
    </svg>
  )
}

type TipoRiga = 'base' | 'meno' | 'piu' | 'totale' | 'info'

function RigaFlusso({ label, valore, tipo, nota }: { label: string; valore: number; tipo: TipoRiga; nota?: string }) {
  const segno = tipo === 'meno' ? '−' : tipo === 'piu' ? '+' : tipo === 'totale' ? '=' : ''
  const coloreValore =
    tipo === 'piu' ? 'text-lime' : tipo === 'meno' ? 'text-pink' : tipo === 'totale' ? 'text-white' : 'text-white/70'
  return (
    <li
      className={`flex items-start justify-between gap-4 py-2.5 ${
        tipo === 'totale' ? 'rounded-xl bg-white/[0.06] px-3 font-semibold' : 'px-3'
      }`}
    >
      <span className="text-sm">
        <span className={tipo === 'info' ? 'text-white/60' : 'text-white/90'}>{label}</span>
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
  const addizionali = r.addizionaleRegionale + r.addizionaleComunale
  const nettoSenzaWelfare = r.nettoAnnuo - r.welfare

  const fette: Fetta[] = [
    { label: 'Netto per te', valore: Math.max(0, nettoSenzaWelfare), colore: '#c6ff3d', classe: 'bg-lime' },
    { label: 'Contributi INPS', valore: r.contributiInps, colore: '#8b5cf6', classe: 'bg-violet' },
    { label: 'IRPEF', valore: r.irpefNetta, colore: '#ff4fd8', classe: 'bg-pink' },
    { label: 'Addizionali', valore: addizionali, colore: '#3de8ff', classe: 'bg-cyan' },
  ]
  const totale = fette.reduce((s, f) => s + f.valore, 0)
  const quotaNetto = totale > 0 ? (fette[0].valore / totale) * 100 : 0
  const aliquotaInps = input.apprendista ? INPS.aliquotaApprendista : INPS.aliquota
  const regione = REGIONI[input.regione]?.nome ?? ''

  const tabClass = (attiva: boolean) =>
    `rounded-full px-4 py-2 text-sm font-semibold transition ${attiva ? 'bg-white text-ink' : 'text-white/70 hover:text-white'}`

  return (
    <section id="dettaglio" aria-labelledby="titolo-dettaglio" className="mx-auto max-w-6xl px-5 pb-20">
      <div className="mb-6 flex flex-wrap items-end justify-between gap-4">
        <div>
          <h2 id="titolo-dettaglio" className="text-3xl font-bold tracking-tight md:text-4xl">
            Dove finiscono i tuoi soldi 🔍
          </h2>
          <p className="mt-2 text-muted">Ogni euro della tua RAL, spiegato senza giri di parole.</p>
        </div>
        <div role="tablist" aria-label="Tipo di dettaglio" className="flex rounded-full border border-line bg-white/5 p-1">
          <button role="tab" aria-selected={vista === 'ciambella'} className={tabClass(vista === 'ciambella')} onClick={() => setVista('ciambella')}>
            Grafico
          </button>
          <button role="tab" aria-selected={vista === 'flusso'} className={tabClass(vista === 'flusso')} onClick={() => setVista('flusso')}>
            Calcolo passo passo
          </button>
        </div>
      </div>

      {vista === 'ciambella' ? (
        <div className="glass grid items-center gap-8 p-6 md:grid-cols-2 md:p-10">
          <Ciambella fette={fette} centro={formatPercent(quotaNetto)} sottotitolo="resta a te" />
          <ul className="space-y-3">
            {fette.map((f) => (
              <li key={f.label} className="flex items-center justify-between gap-4 rounded-2xl border border-line bg-white/[0.03] px-4 py-3">
                <span className="flex items-center gap-3">
                  <span className={`h-3 w-3 rounded-full ${f.classe}`} aria-hidden />
                  <span className="font-medium">{f.label}</span>
                </span>
                <span className="text-right">
                  <span className="block font-display font-bold tabular-nums">{formatEuro(f.valore)}</span>
                  <span className="block text-xs text-muted">
                    {totale > 0 ? formatPercent((f.valore / totale) * 100) : '0%'} · {formatEuro(f.valore / input.mensilita)}/mese
                  </span>
                </span>
              </li>
            ))}
          </ul>
        </div>
      ) : (
        <div className="glass p-4 md:p-8">
          <ol className="space-y-0.5">
            <RigaFlusso tipo="base" label="Retribuzione annua lorda (RAL)" valore={r.ral} />
            <RigaFlusso
              tipo="meno"
              label="Contributi INPS a tuo carico"
              nota={`${formatPercent(aliquotaInps)} della RAL${r.ral > INPS.sogliaAggiuntiva ? ' + 1% sopra ' + formatEuro(INPS.sogliaAggiuntiva) : ''}`}
              valore={r.contributiInps}
            />
            <RigaFlusso tipo="totale" label="Imponibile fiscale" valore={r.imponibile} />
            <RigaFlusso tipo="info" label="IRPEF lorda" nota="23% fino a 28.000 € · 33% fino a 50.000 € · 43% oltre" valore={r.irpefLorda} />
            <RigaFlusso tipo="info" label="Detrazione lavoro dipendente" valore={r.detrazioneLavoro} />
            {r.detrazioniFamiliari > 0 && <RigaFlusso tipo="info" label="Detrazioni familiari a carico" valore={r.detrazioniFamiliari} />}
            {r.detrazioneCuneo > 0 && <RigaFlusso tipo="info" label="Detrazione cuneo fiscale" nota="Per redditi tra 20.000 e 40.000 €" valore={r.detrazioneCuneo} />}
            <RigaFlusso tipo="meno" label="IRPEF netta" nota="IRPEF lorda meno le detrazioni (minimo zero)" valore={r.irpefNetta} />
            <RigaFlusso tipo="meno" label={`Addizionale regionale ${regione}`} valore={r.addizionaleRegionale} />
            <RigaFlusso tipo="meno" label="Addizionale comunale" nota={`${formatPercent(input.addizionaleComunale)} dell'imponibile`} valore={r.addizionaleComunale} />
            {r.trattamentoIntegrativo > 0 && <RigaFlusso tipo="piu" label="Trattamento integrativo" nota="Ex bonus 100 €" valore={r.trattamentoIntegrativo} />}
            {r.bonusCuneo > 0 && <RigaFlusso tipo="piu" label="Somma esente cuneo fiscale" nota="Per redditi fino a 20.000 €, non tassata" valore={r.bonusCuneo} />}
            {r.welfare > 0 && <RigaFlusso tipo="piu" label="Welfare / fringe benefit" valore={r.welfare} />}
            <RigaFlusso tipo="totale" label="Netto annuo" valore={r.nettoAnnuo} />
            <RigaFlusso tipo="totale" label={`Netto mensile (÷ ${input.mensilita})`} valore={r.nettoMensile} />
          </ol>
          {r.irpefNetta === 0 && r.ral > 0 && (
            <p className="mt-4 rounded-xl border border-lime/30 bg-lime/10 px-4 py-3 text-sm text-lime">
              Sei sotto la soglia di imposta: niente IRPEF e niente addizionali 🙌
            </p>
          )}
        </div>
      )}
    </section>
  )
}
