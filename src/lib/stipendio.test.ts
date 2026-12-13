import { taxFreedomDay } from './vibe'
import { leggiStatoUrl, scriviStatoUrl } from './urlState'
import { describe, expect, it } from 'vitest'
import {
  DEFAULT_INPUT,
  IRPEF_2026,
  calcolaStipendio,
  impostaProgressiva,
  ralDaNettoMensile,
} from './stipendio'

describe('impostaProgressiva', () => {
  it('applica gli scaglioni IRPEF 2026', () => {
    expect(impostaProgressiva(28_000, IRPEF_2026)).toBeCloseTo(6_440)
    expect(impostaProgressiva(50_000, IRPEF_2026)).toBeCloseTo(6_440 + 7_260)
    expect(impostaProgressiva(60_000, IRPEF_2026)).toBeCloseTo(6_440 + 7_260 + 4_300)
  })
})

describe('calcolaStipendio', () => {
  it('RAL 30.000 in Lombardia, 13 mensilità (calcolo a mano)', () => {
    const r = calcolaStipendio(DEFAULT_INPUT)
    expect(r.contributiInps).toBeCloseTo(2_757, 0)
    expect(r.imponibile).toBeCloseTo(27_243, 0)
    expect(r.irpefLorda).toBeCloseTo(6_265.89, 1)
    expect(r.detrazioneLavoro).toBeCloseTo(2_044.3, 1)
    expect(r.detrazioneCuneo).toBe(1_000)
    expect(r.irpefNetta).toBeCloseTo(3_221.6, 0)
    expect(r.addizionaleRegionale).toBeCloseTo(377.94, 1)
    expect(r.trattamentoIntegrativo).toBe(0)
    expect(r.nettoMensile).toBeCloseTo(1_801.96, 0)
  })

  it('redditi bassi: niente IRPEF né addizionali, c\'è il trattamento integrativo', () => {
    const r = calcolaStipendio({ ...DEFAULT_INPUT, ral: 9_000 })
    expect(r.irpefNetta).toBe(0)
    expect(r.addizionaleRegionale).toBe(0)
    expect(r.bonusCuneo).toBeGreaterThan(0)
  })

  it('RAL tra 10k e 15k riceve trattamento integrativo e somma esente', () => {
    const r = calcolaStipendio({ ...DEFAULT_INPUT, ral: 14_000 })
    expect(r.trattamentoIntegrativo).toBe(1_200)
    expect(r.bonusCuneo).toBeGreaterThan(0)
  })

  it('RAL zero restituisce zero', () => {
    expect(calcolaStipendio({ ...DEFAULT_INPUT, ral: 0 }).nettoAnnuo).toBe(0)
  })

  it('il netto cresce con la RAL', () => {
    let prev = 0
    for (let ral = 20_000; ral <= 150_000; ral += 5_000) {
      const n = calcolaStipendio({ ...DEFAULT_INPUT, ral }).nettoAnnuo
      expect(n).toBeGreaterThan(prev)
      prev = n
    }
  })

  it('il coniuge a carico aumenta il netto', () => {
    const base = calcolaStipendio(DEFAULT_INPUT).nettoAnnuo
    const conConiuge = calcolaStipendio({ ...DEFAULT_INPUT, coniugeACarico: true }).nettoAnnuo
    expect(conConiuge).toBeGreaterThan(base)
  })
})

describe('ralDaNettoMensile', () => {
  it('ritrova la RAL partendo dal netto', () => {
    const { ral: _ral, ...base } = DEFAULT_INPUT
    void _ral
    const netto = calcolaStipendio(DEFAULT_INPUT).nettoMensile
    expect(ralDaNettoMensile(netto, base)).toBeCloseTo(30_000, -1)
  })
})


describe('stato nell\'URL', () => {
  it('fa andata e ritorno dei parametri', () => {
    const qs = scriviStatoUrl({ ...DEFAULT_INPUT, ral: 42_000, mensilita: 14, regione: 'lazio', contratto: 'determinato' }, 'lordo', 0)
    const s = leggiStatoUrl(qs)
    expect(s.input).toEqual({ ral: 42_000, mensilita: 14, regione: 'lazio', contratto: 'determinato' })
  })

  it('ignora valori non validi', () => {
    const s = leggiStatoUrl('?ral=-5&m=99&reg=atlantide&c=boh')
    expect(s.input).toEqual({})
  })

  it('legge la modalità netto', () => {
    const s = leggiStatoUrl('?mod=netto&netto=2000')
    expect(s.modalita).toBe('netto')
    expect(s.nettoTarget).toBe(2_000)
  })
})

describe('taxFreedomDay', () => {
  it('cade in primavera per una RAL media', () => {
    const d = taxFreedomDay(calcolaStipendio(DEFAULT_INPUT))!
    expect(d.getUTCFullYear()).toBe(2026)
    expect(d.getUTCMonth()).toBeGreaterThanOrEqual(1)
    expect(d.getUTCMonth()).toBeLessThanOrEqual(4)
  })
})
