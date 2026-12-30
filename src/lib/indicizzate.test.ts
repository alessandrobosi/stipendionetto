import { describe, expect, it } from 'vitest'
import { NETTO_PAGINE, RAL_PAGINE, RAL_POPOLARI, NETTO_POPOLARI, datiRal } from './pagine'
import { NETTO_INDICIZZATI, RAL_INDICIZZATE, RAL_INDICIZZATE_EN, viciniIndicizzati } from './indicizzate'
import { casiRal, posizioneRal, regoleRal } from './contestoRal'
import { LORDI_MENSILI, RAL_PART_TIME, apprendistato, lordoMensile, partTime } from './guideContratti'
import { formatNumero } from './format'
import { calcolaStipendio, DEFAULT_INPUT } from './stipendio'

describe('pagine indicizzate', () => {
  it('esistono tutte e comprendono quelle linkate dalla home', () => {
    for (const x of RAL_INDICIZZATE) expect(RAL_PAGINE).toContain(x)
    for (const x of RAL_INDICIZZATE_EN) expect(RAL_INDICIZZATE).toContain(x)
    for (const x of NETTO_INDICIZZATI) expect(NETTO_PAGINE).toContain(x)
    for (const x of RAL_POPOLARI) expect(RAL_INDICIZZATE).toContain(x)
    for (const x of NETTO_POPOLARI) expect(NETTO_INDICIZZATI).toContain(x)
  })

  it('i link vicini portano solo a pagine indicizzate', () => {
    expect(viciniIndicizzati(RAL_INDICIZZATE, 30_000, 2)).toEqual([28_000, 29_000, 30_000, 31_000, 32_000])
    expect(viciniIndicizzati(RAL_INDICIZZATE, 53_000, 1)).toEqual([50_000, 53_000, 55_000])
    expect(viciniIndicizzati(RAL_INDICIZZATE, 200_000, 1)).toEqual([120_000, 150_000, 200_000])
  })
})

describe('contesto per RAL', () => {
  it('posizione rispetto a mediana e media (JobPricing 2025)', () => {
    expect(posizioneRal(30_000)).toContain('nella metà bassa')
    expect(posizioneRal(33_000)).toContain('praticamente uguale')
    expect(posizioneRal(45_000)).toContain('nel 10% più alto')
  })
  it('i testi non contengono valori rotti', () => {
    for (const ral of RAL_PAGINE) {
      const t = posizioneRal(ral) + regoleRal(datiRal(ral)) + casiRal(ral).map((c) => c.mensile13).join()
      expect(t).not.toMatch(/NaN|undefined|Infinity|-\d/)
    }
  })
})

describe('guide su lordo mensile, apprendistato e part time', () => {
  it('lordo mensile: 2.000 € su 13 = RAL 26.000', () => {
    expect(lordoMensile(2_000).netto13).toBeCloseTo(calcolaStipendio({ ...DEFAULT_INPUT, ral: 26_000 }).nettoMensile, 1)
    expect(formatNumero(LORDI_MENSILI.at(-1)!)).toBe('5.000')
  })
  it('apprendista: contributi al 5,84%', () => {
    expect(apprendistato(20_000).app.contributiInps).toBe(1_168)
    expect(apprendistato(20_000).inAnno).toBeGreaterThan(0)
  })
  it('part time: il netto cala meno delle ore', () => {
    for (const ral of RAL_PART_TIME) for (const p of [50, 75]) expect(partTime(ral, p).quotaNetto).toBeGreaterThan(p)
  })
})
