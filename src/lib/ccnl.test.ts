import { describe, expect, it } from 'vitest'
import { CCNL, MENSILITA_CCNL, isCcnl } from './ccnl'
import { DEFAULT_INPUT, calcolaStipendio } from './stipendio'
import { leggiStatoUrl, scriviStatoUrl } from './urlState'

describe('CCNL', () => {
  it('mensilità dei contratti principali', () => {
    expect(MENSILITA_CCNL.commercio).toBe(14)
    expect(MENSILITA_CCNL.turismo).toBe(14)
    expect(MENSILITA_CCNL.metalmeccanico).toBe(13)
    expect(MENSILITA_CCNL.bancario).toBe(13)
    expect(MENSILITA_CCNL.elettrico).toBe(14)
    expect(CCNL.slice(1, 4)).toEqual(['commercio', 'metalmeccanico', 'bancario'])
    expect(CCNL.at(-1)).toBe('altro')
    expect(MENSILITA_CCNL.no).toBeNull()
    expect(MENSILITA_CCNL.altro).toBeNull()
    expect(CCNL[0]).toBe('no')
  })

  it('il CCNL non cambia il netto annuo, solo la rata mensile', () => {
    const base = calcolaStipendio({ ...DEFAULT_INPUT, ral: 30_000 })
    const commercio = calcolaStipendio({ ...DEFAULT_INPUT, ral: 30_000, ccnl: 'commercio', mensilita: 14 })
    expect(commercio.nettoAnnuo).toBe(base.nettoAnnuo)
    expect(commercio.nettoMensile).toBeCloseTo(base.nettoAnnuo / 14, 1)
  })

  it('parametro URL ccnl: valido, assente o inventato', () => {
    expect(leggiStatoUrl('?ral=30000&ccnl=commercio').input.ccnl).toBe('commercio')
    expect(leggiStatoUrl('?ral=30000&ccnl=inventato').input.ccnl).toBeUndefined()
    expect(leggiStatoUrl('?ral=30000&ccnl=toString').input.ccnl).toBeUndefined()
    expect(scriviStatoUrl({ ...DEFAULT_INPUT, ccnl: 'turismo', mensilita: 14 }, 'lordo', 0)).toContain('ccnl=turismo')
    expect(scriviStatoUrl(DEFAULT_INPUT, 'lordo', 0)).not.toContain('ccnl')
    expect(isCcnl(null)).toBe(false)
  })
})
