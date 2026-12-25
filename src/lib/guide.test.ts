import { describe, expect, it } from 'vitest'
import { DEFAULT_INPUT, calcolaStipendio } from './stipendio'
import { TUTTE_LE_PAGINE, metaPagina, paginaDaPath, pathPagina } from './pagine'
import { AUMENTI, CONFRONTI, RAL_AUMENTO, RAL_INIZIO_RISPARMIO, RAL_RISPARMIO_PIENO, aumento, confronto2027, confrontoRal, under30 } from './guide'
import { leggiStatoUrl, scriviStatoUrl } from './urlState'

describe('regole 2027', () => {
  it('senza anno valgono ancora le regole 2026', () => {
    expect(calcolaStipendio({ ...DEFAULT_INPUT, ral: 80_000 })).toEqual(calcolaStipendio({ ...DEFAULT_INPUT, ral: 80_000, anno: 2026 }))
  })

  it('nessuna differenza fino a 50.000 € di imponibile, poi il 10% fino a 500 €', () => {
    expect(confronto2027(30_000).differenza).toBe(0)
    expect(confronto2027(55_000).differenza).toBe(0)
    // RAL 58.000: contributi 5.330,20 + 17,76, imponibile 52.652,04, risparmio 265,20
    expect(confronto2027(58_000).differenza).toBeCloseTo(265.2, 1)
    expect(confronto2027(70_000).differenza).toBeCloseTo(500, 1)
    expect(confronto2027(200_000).differenza).toBeCloseTo(500, 1)
  })

  it('soglie in RAL (calcolo a mano)', () => {
    expect(RAL_INIZIO_RISPARMIO).toBeCloseTo(50_000 / 0.9081, 0)
    expect(RAL_RISPARMIO_PIENO).toBeCloseTo((55_000 - 562.24) / 0.8981, 0)
  })

  it('l\'anno passa nell\'URL solo se diverso dal predefinito', () => {
    expect(scriviStatoUrl({ ...DEFAULT_INPUT, anno: 2026 }, 'lordo', 0)).not.toContain('a=')
    expect(leggiStatoUrl(scriviStatoUrl({ ...DEFAULT_INPUT, anno: 2027 }, 'lordo', 0)).input.anno).toBe(2027)
    expect(leggiStatoUrl('?a=1999').input.anno).toBeUndefined()
  })
})

describe('guide', () => {
  it('ogni aumento in tabella lascia un netto positivo e inferiore al lordo', () => {
    for (const x of AUMENTI)
      for (const ral of RAL_AUMENTO) {
        const r = aumento(ral, x)
        expect(r.nettoAnno).toBeGreaterThan(0)
        expect(r.nettoAnno).toBeLessThan(x)
      }
  })

  it('confronti: le voci spiegano tutta la differenza lorda', () => {
    for (const [a, b] of CONFRONTI) {
      const c = confrontoRal(a, b)
      const bonus = (r: typeof c.a) => r.trattamentoIntegrativo + r.bonusCuneo
      expect(b - a - (c.b.trattenute - c.a.trattenute) + bonus(c.b) - bonus(c.a)).toBeCloseTo(c.annuo, 1)
      for (const r of c.regioni) expect(r.annuo).toBeGreaterThan(0)
    }
  })

  it('under 30: 28.000 € di RAL (calcolo a mano)', () => {
    // imponibile 25.426,80: il 30% esente è 7.628,04, tutto nello scaglione al 23%
    expect(under30(28_000).risparmio).toBeCloseTo(7_628.04 * 0.23, 0)
  })

  it('ogni pagina si ritrova dal suo percorso e ha un titolo unico', () => {
    for (const p of TUTTE_LE_PAGINE) expect(paginaDaPath(pathPagina(p))).toEqual(p)
    const titoli = TUTTE_LE_PAGINE.map((p) => metaPagina(p).title)
    expect(new Set(titoli).size).toBe(titoli.length)
  })
})
