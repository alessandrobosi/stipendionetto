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
