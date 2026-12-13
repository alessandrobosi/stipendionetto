import type { ReactNode } from 'react'
import { useT } from '../i18n'

export function Label({ children, hint, htmlFor }: { children: ReactNode; hint?: string; htmlFor?: string }) {
  return (
    <label htmlFor={htmlFor} className="mb-2 flex items-baseline justify-between gap-2 text-sm font-medium text-white/90">
      <span>{children}</span>
      {hint && <span className="text-xs font-normal text-muted">{hint}</span>}
    </label>
  )
}

interface ChipsProps<T extends string | number> {
  value: T
  options: { value: T; label: string }[]
  onChange: (v: T) => void
  ariaLabel: string
}

export function Chips<T extends string | number>({ value, options, onChange, ariaLabel }: ChipsProps<T>) {
  return (
    <div role="radiogroup" aria-label={ariaLabel} className="flex flex-wrap gap-2">
      {options.map((o) => {
        const attivo = o.value === value
        return (
          <button
            key={String(o.value)}
            type="button"
            role="radio"
            aria-checked={attivo}
            onClick={() => onChange(o.value)}
            className={`rounded-full border px-4 py-2 text-sm font-semibold transition ${
              attivo
                ? 'border-lime bg-lime text-ink shadow-[0_0_24px_-4px] shadow-lime/60'
                : 'border-line bg-white/5 text-white/80 hover:border-white/30 hover:text-white'
            }`}
          >
            {o.label}
          </button>
        )
      })}
    </div>
  )
}

export function Toggle({ checked, onChange, label, hint }: { checked: boolean; onChange: (v: boolean) => void; label: string; hint?: string }) {
  return (
    <button
      type="button"
      role="switch"
      aria-checked={checked}
      onClick={() => onChange(!checked)}
      className="flex w-full items-center justify-between gap-4 rounded-2xl border border-line bg-white/[0.03] px-4 py-3 text-left transition hover:border-white/25"
    >
      <span>
        <span className="block text-sm font-medium">{label}</span>
        {hint && <span className="block text-xs text-muted">{hint}</span>}
      </span>
      <span className={`relative h-6 w-11 shrink-0 rounded-full transition ${checked ? 'bg-lime' : 'bg-white/15'}`}>
        <span className={`absolute top-0.5 h-5 w-5 rounded-full bg-white transition-all ${checked ? 'left-5.5 bg-ink' : 'left-0.5'}`} />
      </span>
    </button>
  )
}

export function Stepper({ value, onChange, min = 0, max = 15, label }: { value: number; onChange: (v: number) => void; min?: number; max?: number; label: string }) {
  const t = useT()
  const btn = 'grid h-9 w-9 place-items-center rounded-full border border-line bg-white/5 text-lg font-bold transition hover:border-lime hover:text-lime disabled:opacity-30 disabled:hover:border-line disabled:hover:text-white'
  return (
    <div className="flex items-center justify-between gap-4 rounded-2xl border border-line bg-white/[0.03] px-4 py-2.5">
      <span className="text-sm font-medium">{label}</span>
      <div className="flex items-center gap-3">
        <button type="button" className={btn} aria-label={t.form.diminuisci(label)} disabled={value <= min} onClick={() => onChange(value - 1)}>−</button>
        <span className="w-5 text-center font-display text-lg font-bold tabular-nums" aria-live="polite">{value}</span>
        <button type="button" className={btn} aria-label={t.form.aumenta(label)} disabled={value >= max} onClick={() => onChange(value + 1)}>+</button>
      </div>
    </div>
  )
}

export const inputClass =
  'w-full rounded-2xl border border-line bg-white/[0.04] px-4 py-3 text-white outline-none transition placeholder:text-white/30 focus:border-lime focus:ring-2 focus:ring-lime/30'
