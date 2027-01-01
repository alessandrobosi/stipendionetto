import { useState } from 'react'
import { ANNI, ANNO, LEGGE_2027_DEFINITIVA, type InputStipendio } from '../lib/stipendio'
import { REGIONI_ORDINATE } from '../lib/regioni'
import { formatNumero } from '../lib/format'
import { Chips, Label, Stepper, Toggle, inputClass } from './ui'
import { useT } from '../i18n'
import { REGIMI_RIENTRO, quotaTassataRientro, type RegimeRientro } from '../lib/rientro'
import { CCNL, MENSILITA_CCNL, type Ccnl } from '../lib/ccnl'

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

const selectClass =
  "appearance-none bg-[url('data:image/svg+xml;utf8,<svg xmlns=%22http://www.w3.org/2000/svg%22 viewBox=%220 0 20 20%22 fill=%22%239b9a92%22><path d=%22M5 7l5 6 5-6z%22/></svg>')] bg-[length:1.1rem] bg-[right_1rem_center] bg-no-repeat pr-10"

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
        <span className="pointer-events-none absolute top-1/2 left-4 -translate-y-1/2 font-display text-2xl text-muted">€</span>
        <input
          id={id}
          inputMode="numeric"
          autoComplete="off"
          value={valore ? formatNumero(valore) : ''}
          placeholder={placeholder}
          onChange={(e) => onChange(Math.min(soloNumero(e.target.value), max))}
          className={`${inputClass} py-4 pl-11 font-display text-3xl font-semibold tracking-tight tabular-nums md:text-4xl`}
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
      <div className="mt-1 flex justify-between font-display text-[0.6875rem] text-muted">
        <span>0 €</span>
        <span>{etichettaMax}</span>
      </div>
    </div>
  )
}

function SwitchModalita({ modalita, onModalita }: { modalita: Modalita; onModalita: (m: Modalita) => void }) {
  const t = useT()
  const opzioni: { value: Modalita; label: string }[] = [
    { value: 'lordo', label: t.form.lordoNetto },
    { value: 'netto', label: t.form.nettoLordo },
  ]
  return (
    <div role="radiogroup" aria-label={t.form.tipoCalcoloAria} className="grid grid-cols-2 rounded-lg border border-line bg-white/5 p-1">
      {opzioni.map((o) => {
        const attivo = o.value === modalita
        return (
          <button
            key={o.value}
            type="button"
            role="radio"
            aria-checked={attivo}
            onClick={() => onModalita(o.value)}
            className={`rounded-md px-4 py-2.5 text-sm font-semibold transition ${
              attivo ? 'bg-lime text-ink' : 'text-paper/70 hover:text-paper'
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
  const t = useT()
  const rientro = input.rientro ?? 'no'
  // Un link condiviso con il rientro dei cervelli apre il pannello, così l'opzione si vede
  const [rientroVisto, setRientroVisto] = useState(rientro)
  if (rientro !== rientroVisto) {
    setRientroVisto(rientro)
    if (rientro !== 'no') setAvanzate(true)
  }
  // Stessa cosa per il CCNL
  const ccnl = input.ccnl ?? 'no'
  const [ccnlVisto, setCcnlVisto] = useState(ccnl)
  if (ccnl !== ccnlVisto) {
    setCcnlVisto(ccnl)
    if (ccnl !== 'no') setAvanzate(true)
  }
  const scegliCcnl = (c: Ccnl) => {
    const m = MENSILITA_CCNL[c]
    onChange(m ? { ccnl: c, mensilita: m } : { ccnl: c })
  }

  return (
    <form className="glass space-y-7 p-6 md:p-8" onSubmit={(e) => e.preventDefault()} aria-label={t.form.aria}>
      <SwitchModalita modalita={modalita} onModalita={onModalita} />

      {modalita === 'lordo' ? (
        <CampoImporto
          id="ral"
          label={t.form.ralLabel}
          hint={t.form.ralHint}
          valore={input.ral}
          placeholder={formatNumero(30_000)}
          max={5_000_000}
          maxSlider={RAL_MAX_SLIDER}
          step={500}
          etichettaMax="150k+"
          onChange={(ral) => onChange({ ral })}
        />
      ) : (
        <CampoImporto
          id="netto"
          label={t.form.nettoLabel}
          hint={t.form.nettoHint}
          valore={nettoTarget}
          placeholder={formatNumero(1_800)}
          max={200_000}
          maxSlider={NETTO_MAX_SLIDER}
          step={50}
          etichettaMax="8k+"
          onChange={onNettoTarget}
        />
      )}

      {/* Anno delle regole fiscali */}
      <div>
        <Label hint={t.form.annoHint}>{t.form.annoLabel}</Label>
        <Chips
          ariaLabel={t.form.annoLabel}
          value={input.anno ?? ANNO}
          onChange={(v) => onChange({ anno: v })}
          options={ANNI.map((a) => ({ value: a, label: String(a) }))}
        />
        {(input.anno ?? ANNO) === 2027 && <p className="mt-2 text-xs text-muted">{t.form.annoNota2027(LEGGE_2027_DEFINITIVA)}</p>}
      </div>

      {/* Mensilità */}
      <div>
        <Label hint={t.form.mensilitaHint}>{t.form.mensilitaLabel}</Label>
        <Chips
          ariaLabel={t.form.mensilitaLabel}
          value={input.mensilita}
          onChange={(v) => onChange({ mensilita: v })}
          options={[12, 13, 14, 15].map((n) => ({ value: n, label: String(n) }))}
        />
      </div>

      {/* Regione + contratto */}
      <div className="grid gap-6 md:grid-cols-2">
        <div>
          <Label htmlFor="regione">{t.form.regioneLabel}</Label>
          <select
            id="regione"
            value={input.regione}
            onChange={(e) => onChange({ regione: e.target.value })}
            className={`${inputClass} ${selectClass}`}
          >
            {REGIONI_ORDINATE.map((r) => (
              <option key={r.id} value={r.id} className="bg-surface">
                {r.nome}
              </option>
            ))}
          </select>
        </div>
        <div>
          <Label>{t.form.contrattoLabel}</Label>
          <Chips
            ariaLabel={t.form.contrattoAria}
            value={input.contratto}
            onChange={(v) => onChange({ contratto: v })}
            options={[
              { value: 'indeterminato', label: t.form.indeterminato },
              { value: 'determinato', label: t.form.determinato },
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
          className="flex w-full items-center justify-between text-left text-sm font-semibold text-paper/90 hover:text-lime"
        >
          <span>{t.form.avanzate}</span>
          <span className={`font-display text-lg text-muted transition ${avanzate ? 'rotate-45' : ''}`} aria-hidden>
            +
          </span>
        </button>

        {avanzate && (
          <div className="mt-5 space-y-3">
            <Toggle
              label={t.form.apprendista}
              hint={t.form.apprendistaHint}
              checked={input.apprendista}
              onChange={(v) => onChange({ apprendista: v })}
            />
            <Toggle
              label={t.form.coniuge}
              hint={t.form.coniugeHint}
              checked={input.coniugeACarico}
              onChange={(v) => onChange({ coniugeACarico: v })}
            />
            <Stepper label={t.form.figli} value={input.figli} onChange={(v) => onChange({ figli: v })} />
            {input.figli > 0 && (
              <div className="flex items-center justify-between gap-4 rounded-lg border border-line bg-white/[0.03] px-4 py-2.5">
                <span className="text-sm font-medium">{t.form.figliAl}</span>
                <Chips
                  ariaLabel={t.form.quotaFigliAria}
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
              {t.form.notaFigli}
            </p>
            <Stepper label={t.form.altriFamiliari} value={input.altriFamiliari} onChange={(v) => onChange({ altriFamiliari: v })} />
            <Toggle
              label={t.form.trattamento}
              hint={t.form.trattamentoHint}
              checked={input.includiTrattamentoIntegrativo}
              onChange={(v) => onChange({ includiTrattamentoIntegrativo: v })}
            />

            <div className="rounded-lg border border-line bg-white/[0.03] px-4 py-3">
              <Label htmlFor="ccnl" hint={t.form.ccnlHint}>{t.form.ccnl}</Label>
              <select
                id="ccnl"
                value={ccnl}
                onChange={(e) => scegliCcnl(e.target.value as Ccnl)}
                className={`${inputClass} ${selectClass}`}
              >
                {CCNL.map((c) => (
                  <option key={c} value={c} className="bg-surface">
                    {t.form.ccnlOpzioni[c]}
                  </option>
                ))}
              </select>
              {ccnl !== 'no' && <p className="mt-2 text-xs text-muted">{t.form.ccnlNota(MENSILITA_CCNL[ccnl])}</p>}
            </div>

            <div className="rounded-lg border border-line bg-white/[0.03] px-4 py-3">
              <Label htmlFor="rientro" hint={t.form.rientroHint}>{t.form.rientro}</Label>
              <select
                id="rientro"
                value={rientro}
                onChange={(e) => onChange({ rientro: e.target.value as RegimeRientro })}
                className={`${inputClass} ${selectClass}`}
              >
                {REGIMI_RIENTRO.map((r) => (
                  <option key={r} value={r} className="bg-surface">
                    {t.form.rientroOpzioni[r]}
                  </option>
                ))}
              </select>
              {rientro !== 'no' && (
                <p className="mt-2 text-xs text-muted">
                  {t.form.rientroNota(quotaTassataRientro(rientro, input.regione), rientro === 'nuovo' || rientro === 'nuovoFigli')}
                </p>
              )}
            </div>

            <div className="grid gap-4 pt-2 sm:grid-cols-3">
              <div>
                <Label htmlFor="giorni" hint="1-365">{t.form.giorni}</Label>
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
                <Label htmlFor="comunale" hint="%">{t.form.comunale}</Label>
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
                <Label htmlFor="welfare" hint={t.form.welfareHint}>{t.form.welfare}</Label>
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
