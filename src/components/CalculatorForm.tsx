import { useState } from 'react'
import type { InputStipendio } from '../lib/stipendio'
import { REGIONI_ORDINATE } from '../lib/regioni'
import { formatNumero } from '../lib/format'
import { Chips, Label, Stepper, Toggle, inputClass } from './ui'

const RAL_MAX_SLIDER = 150_000
const NETTO_MAX_SLIDER = 8_000

import type { Modalita } from '../lib/urlState'
export type { Modalita }

interface Props {
  input: InputStipendio
  onChange: (patch: Partial<InputStipendio>) => void
  modalita: Modalita
  onModalita: (m: Modalita) => void
  nettoTarget: number
  onNettoTarget: (n: number) => void
}

const soloNumero = (s: string) => Number(s.replace(/[^\d]/g, '')) || 0

interface CampoImportoProps {
  id: string
  label: string
  hint: string
  valore: number
  placeholder: string
  max: number
  maxSlider: number
  step: number
  etichettaMax: string
  onChange: (n: number) => void
}

function CampoImporto({ id, label, hint, valore, placeholder, max, maxSlider, step, etichettaMax, onChange }: CampoImportoProps) {
  const percentuale = Math.min(100, (valore / maxSlider) * 100)
  return (
    <div>
      <Label htmlFor={id} hint={hint}>{label}</Label>
      <div className="relative">
        <span className="pointer-events-none absolute top-1/2 left-5 -translate-y-1/2 font-display text-3xl font-bold text-lime">€</span>
        <input
          id={id}
          inputMode="numeric"
          autoComplete="off"
          value={valore ? formatNumero(valore) : ''}
          placeholder={placeholder}
          onChange={(e) => onChange(Math.min(soloNumero(e.target.value), max))}
          className={`${inputClass} py-4 pl-12 font-display text-3xl font-bold tabular-nums md:text-4xl`}
        />
      </div>
      <input
        type="range"
        aria-label={label}
        min={0}
        max={maxSlider}
        step={step}
        value={Math.min(valore, maxSlider)}
        onChange={(e) => onChange(Number(e.target.value))}
        className="range-neon mt-4 w-full"
        style={{ ['--p' as string]: `${percentuale}%` }}
      />
      <div className="mt-1 flex justify-between text-xs text-muted">
        <span>0 €</span>
        <span>{etichettaMax}</span>
      </div>
    </div>
  )
}

function SwitchModalita({ modalita, onModalita }: { modalita: Modalita; onModalita: (m: Modalita) => void }) {
  const opzioni: { value: Modalita; label: string }[] = [
    { value: 'lordo', label: 'Lordo → Netto' },
    { value: 'netto', label: 'Netto → Lordo' },
  ]
  return (
    <div role="radiogroup" aria-label="Tipo di calcolo" className="grid grid-cols-2 rounded-full border border-line bg-white/5 p-1">
      {opzioni.map((o) => {
        const attivo = o.value === modalita
        return (
          <button
            key={o.value}
            type="button"
            role="radio"
            aria-checked={attivo}
            onClick={() => onModalita(o.value)}
            className={`rounded-full px-4 py-2.5 text-sm font-semibold transition ${
              attivo ? 'bg-gradient-to-r from-lime to-cyan text-ink shadow-[0_0_24px_-6px] shadow-lime/70' : 'text-white/70 hover:text-white'
            }`}
          >
            {o.label}
          </button>
        )
      })}
    </div>
  )
}

export function CalculatorForm({ input, onChange, modalita, onModalita, nettoTarget, onNettoTarget }: Props) {
  const [avanzate, setAvanzate] = useState(false)

  return (
    <form className="glass space-y-7 p-6 md:p-8" onSubmit={(e) => e.preventDefault()} aria-label="Calcolatore stipendio netto">
      <SwitchModalita modalita={modalita} onModalita={onModalita} />

      {modalita === 'lordo' ? (
        <CampoImporto
          id="ral"
          label="La tua RAL 💼"
          hint="Retribuzione Annua Lorda"
          valore={input.ral}
          placeholder="30.000"
          max={5_000_000}
          maxSlider={RAL_MAX_SLIDER}
          step={500}
          etichettaMax="150k+"
          onChange={(ral) => onChange({ ral })}
        />
      ) : (
        <CampoImporto
          id="netto"
          label="Il netto che vuoi al mese 🎯"
          hint="Ti diciamo la RAL da chiedere"
          valore={nettoTarget}
          placeholder="1.800"
          max={200_000}
          maxSlider={NETTO_MAX_SLIDER}
          step={50}
          etichettaMax="8k+"
          onChange={onNettoTarget}
        />
      )}

      {/* Mensilità */}
      <div>
        <Label hint="Quante buste paga all'anno">Mensilità</Label>
        <Chips
          ariaLabel="Mensilità"
          value={input.mensilita}
          onChange={(v) => onChange({ mensilita: v })}
          options={[12, 13, 14, 15].map((n) => ({ value: n, label: String(n) }))}
        />
      </div>

      {/* Regione + contratto */}
      <div className="grid gap-6 md:grid-cols-2">
        <div>
          <Label htmlFor="regione">Dove vivi 📍</Label>
          <select
            id="regione"
            value={input.regione}
            onChange={(e) => onChange({ regione: e.target.value })}
            className={`${inputClass} appearance-none bg-[url('data:image/svg+xml;utf8,<svg xmlns=%22http://www.w3.org/2000/svg%22 viewBox=%220 0 20 20%22 fill=%22%23c6ff3d%22><path d=%22M5 7l5 6 5-6z%22/></svg>')] bg-[length:1.1rem] bg-[right_1rem_center] bg-no-repeat pr-10`}
          >
            {REGIONI_ORDINATE.map((r) => (
              <option key={r.id} value={r.id} className="bg-surface">
                {r.nome}
              </option>
            ))}
          </select>
        </div>
        <div>
          <Label>Contratto</Label>
          <Chips
            ariaLabel="Tipo di contratto"
            value={input.contratto}
            onChange={(v) => onChange({ contratto: v })}
            options={[
              { value: 'indeterminato', label: 'Indeterminato' },
              { value: 'determinato', label: 'Determinato' },
            ]}
          />
        </div>
      </div>

      {/* Opzioni avanzate */}
      <div className="border-t border-line pt-5">
        <button
          type="button"
          aria-expanded={avanzate}
          onClick={() => setAvanzate((v) => !v)}
          className="flex w-full items-center justify-between text-left text-sm font-semibold text-white/90 hover:text-lime"
        >
          <span>⚙️ Famiglia, apprendistato e altri dettagli</span>
          <span className={`text-lime transition ${avanzate ? 'rotate-45' : ''}`} aria-hidden>
            +
          </span>
        </button>

        {avanzate && (
          <div className="mt-5 space-y-3">
            <Toggle
              label="Apprendistato"
              hint="Contributi INPS ridotti al 5,84%"
              checked={input.apprendista}
              onChange={(v) => onChange({ apprendista: v })}
            />
            <Toggle
              label="Coniuge a carico"
              hint="Reddito annuo del coniuge sotto i 2.840,51 €"
              checked={input.coniugeACarico}
              onChange={(v) => onChange({ coniugeACarico: v })}
            />
            <Stepper label="Figli a carico (21-29 anni)" value={input.figli} onChange={(v) => onChange({ figli: v })} />
            {input.figli > 0 && (
              <div className="flex items-center justify-between gap-4 rounded-2xl border border-line bg-white/[0.03] px-4 py-2.5">
                <span className="text-sm font-medium">Figli a carico al</span>
                <Chips
                  ariaLabel="Percentuale di carico dei figli"
                  value={input.quotaFigli}
                  onChange={(v) => onChange({ quotaFigli: v })}
                  options={[
                    { value: 100 as const, label: '100%' },
                    { value: 50 as const, label: '50%' },
                  ]}
                />
              </div>
            )}
            <p className="px-1 text-xs text-muted">
              I figli sotto i 21 anni non danno detrazioni in busta paga: ci pensa l'assegno unico INPS.
            </p>
            <Stepper label="Altri familiari a carico" value={input.altriFamiliari} onChange={(v) => onChange({ altriFamiliari: v })} />
            <Toggle
              label="Trattamento integrativo"
              hint="L'ex bonus 100 € al mese, per redditi fino a 28.000 €"
              checked={input.includiTrattamentoIntegrativo}
              onChange={(v) => onChange({ includiTrattamentoIntegrativo: v })}
            />

            <div className="grid gap-4 pt-2 sm:grid-cols-3">
              <div>
                <Label htmlFor="giorni" hint="1-365">Giorni lavorati</Label>
                <input
                  id="giorni"
                  type="number"
                  min={1}
                  max={365}
                  value={input.giorni}
                  onChange={(e) => onChange({ giorni: Math.min(365, Math.max(1, Number(e.target.value) || 1)) })}
                  className={inputClass}
                />
              </div>
              <div>
                <Label htmlFor="comunale" hint="%">Add. comunale</Label>
                <input
                  id="comunale"
                  type="number"
                  min={0}
                  max={0.9}
                  step={0.1}
                  value={input.addizionaleComunale}
                  onChange={(e) => onChange({ addizionaleComunale: Math.min(0.9, Math.max(0, Number(e.target.value) || 0)) })}
                  className={inputClass}
                />
              </div>
              <div>
                <Label htmlFor="welfare" hint="€/anno">Welfare / benefit</Label>
                <input
                  id="welfare"
                  inputMode="numeric"
                  value={input.welfare ? formatNumero(input.welfare) : ''}
                  placeholder="0"
                  onChange={(e) => onChange({ welfare: soloNumero(e.target.value) })}
                  className={inputClass}
                />
              </div>
            </div>
          </div>
        )}
      </div>
    </form>
  )
}
