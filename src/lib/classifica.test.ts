import { describe, expect, it } from 'vitest'
import { RAL_CSV, classifica, csvClassifica, scalini, sintesi } from './classifica'
import { paginaDaPath } from './pagine'
import { paginaEnDaPath } from './pagineEn'
import { pathEquivalente } from '../i18n/percorsi'

describe('classifica per regione', () => {
  it('ha 21 posti, dal netto più alto, con i pari merito sulla stessa posizione', () => {
    const c = classifica(35_000)
    expect(c).toHaveLength(21)
    expect(c[0]).toMatchObject({ id: 'bolzano', posto: 1, addizionale: 0 })
    const pari = c.filter((x) => x.posto === 2).map((x) => x.id)
    expect(pari).toEqual(['basilicata', 'friuli', 'sardegna', 'sicilia', 'trento', 'valledaosta', 'veneto'])
    expect(c[8].posto).toBe(9)
    expect(c[20]).toMatchObject({ id: 'lazio', posto: 21, suUltima: 0 })
  })

  it('i testi con l\'articolo scritto a mano restano veri ("la Campania", "il Molise", "nel Lazio")', () => {
    expect(sintesi(30_000).ultima.id).toBe('campania')
    expect(sintesi(35_000).ultima.id).toBe('lazio')
    expect(sintesi(50_000).ultima.id).toBe('lazio')
  })

  it('trova gli scalini, il più alto a Bolzano e poi in Trentino', () => {
    const s = scalini()
    expect(s[0]).toMatchObject({ id: 'bolzano', imponibile: 90_000 })
    expect(s[0].perdita).toBeCloseTo(430.5, 1)
    expect(s[1]).toMatchObject({ id: 'trento', imponibile: 30_000 })
    expect(s[1].perdita).toBeCloseTo(369, 1)
    expect(s.find((x) => x.id === 'lazio' && x.imponibile === 28_000)!.perdita).toBeCloseTo(259.5 + 432.9 - 60 - 484.4, 1)
  })

  it('il CSV ha una riga per regione e RAL', () => {
    const righe = csvClassifica().trimEnd().split('\r\n')
    expect(righe).toHaveLength(1 + 21 * RAL_CSV.length)
    expect(righe.every((r) => r.split(';').length === 7)).toBe(true)
  })

  it('riconosce i percorsi e il selettore lingua', () => {
    expect(paginaDaPath('/stipendio-netto-per-regione/')).toEqual({ tipo: 'classifica' })
    expect(paginaDaPath('/metodo/')).toEqual({ tipo: 'metodo' })
    expect(paginaEnDaPath('/en/net-salary-by-region/')).toEqual({ tipo: 'classifica' })
    expect(pathEquivalente({ tipo: 'classifica' }, 'en')).toBe('/en/net-salary-by-region/')
    expect(pathEquivalente({ tipo: 'metodo' }, 'en')).toBe('/en/')
  })
})
