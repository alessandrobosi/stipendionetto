import { describe, expect, it } from 'vitest'
import { linguaDaPath } from './lingue'
import { TESTI } from '.'
import { formatEuro, impostaLocale } from '../lib/format'

describe('lingue', () => {
  it('riconosce la lingua solo dal prefisso del percorso', () => {
    expect(linguaDaPath('/')).toBe('it')
    expect(linguaDaPath('/stipendio-netto/45000')).toBe('it')
    expect(linguaDaPath('/en/')).toBe('en')
    expect(linguaDaPath('/en')).toBe('en')
    expect(linguaDaPath('/de/index.html')).toBe('de')
    expect(linguaDaPath('/es/')).toBe('es')
    expect(linguaDaPath('/enterprise')).toBe('it')
  })

  it('formatta gli importi nella lingua della pagina', () => {
    impostaLocale('en-GB')
    expect(formatEuro(45_000)).toBe('€45,000')
    impostaLocale('it-IT')
    expect(formatEuro(45_000).replace(/\s/g, ' ')).toBe('45.000 €')
  })

  it('ogni lingua straniera dice che il calcolo vale per l\'Italia e ha FAQ e glossario', () => {
    for (const l of ['en', 'es', 'de'] as const) {
      expect(TESTI[l].hero.avviso).toContain('🇮🇹')
      expect(TESTI[l].faq.lista().length).toBeGreaterThan(5)
      expect(TESTI[l].glossario?.voci.length).toBeGreaterThan(5)
    }
    expect(TESTI.it.hero.avviso).toBeNull()
  })
})

import { paginaEnDaPath } from '../lib/pagineEn'
import { pathEquivalente } from './percorsi'

describe('pagine per RAL in inglese', () => {
  it('riconosce le pagine inglesi dal percorso', () => {
    expect(paginaEnDaPath('/en/net-salary/45000')).toEqual({ tipo: 'ral', ral: 45_000 })
    expect(paginaEnDaPath('/en/net-salary/45000.html')).toEqual({ tipo: 'ral', ral: 45_000 })
    expect(paginaEnDaPath('/en/net-salary/')).toEqual({ tipo: 'indice-ral' })
    expect(paginaEnDaPath('/en/net-salary/45123')).toEqual({ tipo: 'home' })
    expect(paginaEnDaPath('/en/')).toEqual({ tipo: 'home' })
  })

  it('il selettore lingua porta alla stessa pagina quando esiste', () => {
    const p = { tipo: 'ral', ral: 45_000 } as const
    expect(pathEquivalente(p, 'en')).toBe('/en/net-salary/45000')
    expect(pathEquivalente(p, 'it')).toBe('/stipendio-netto/45000')
    expect(pathEquivalente(p, 'de')).toBe('/de/')
    expect(pathEquivalente({ tipo: 'netto', netto: 2_000 }, 'en')).toBe('/en/')
  })
})
