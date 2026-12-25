import { REGIONI } from './regioni'
import { ANNI, ANNO, type InputStipendio } from './stipendio'
import { isRegimeRientro } from './rientro'
import { isCcnl } from './ccnl'

export type Modalita = 'lordo' | 'netto'

export interface StatoUrl {
  input: Partial<InputStipendio>
  modalita?: Modalita
  nettoTarget?: number
}

const intero = (v: string | null, min: number, max: number) => {
  if (v === null) return undefined
  const n = Number(v)
  return Number.isFinite(n) && n >= min && n <= max ? Math.round(n) : undefined
}

/** Legge dalla query string solo i parametri validi (gli altri vengono ignorati). */
export function leggiStatoUrl(search: string): StatoUrl {
  const p = new URLSearchParams(search)
  const input: Partial<InputStipendio> = {}
  const ral = intero(p.get('ral'), 0, 5_000_000)
  if (ral !== undefined) input.ral = ral
  const anno = ANNI.find((a) => String(a) === p.get('a'))
  if (anno) input.anno = anno
  const m = intero(p.get('m'), 12, 15)
  if (m !== undefined) input.mensilita = m
  const reg = p.get('reg')
  if (reg && reg in REGIONI) input.regione = reg
  const c = p.get('c')
  if (c === 'determinato' || c === 'indeterminato') input.contratto = c
  const rc = p.get('rc')
  if (isRegimeRientro(rc)) input.rientro = rc
  const ccnl = p.get('ccnl')
  if (isCcnl(ccnl) && ccnl !== 'no') input.ccnl = ccnl

  const modalita: Modalita | undefined = p.get('mod') === 'netto' ? 'netto' : undefined
  const nettoTarget = intero(p.get('netto'), 0, 200_000)
  return { input, modalita, nettoTarget }
}

export function scriviStatoUrl(input: InputStipendio, modalita: Modalita, nettoTarget: number): string {
  const p = new URLSearchParams()
  if (modalita === 'netto') {
    p.set('mod', 'netto')
    p.set('netto', String(Math.round(nettoTarget)))
  } else {
    p.set('ral', String(Math.round(input.ral)))
  }
  if (input.anno && input.anno !== ANNO) p.set('a', String(input.anno))
  p.set('m', String(input.mensilita))
  p.set('reg', input.regione)
  if (input.contratto === 'determinato') p.set('c', 'determinato')
  if (input.rientro && input.rientro !== 'no') p.set('rc', input.rientro)
  if (input.ccnl && input.ccnl !== 'no') p.set('ccnl', input.ccnl)
  return `?${p.toString()}`
}
