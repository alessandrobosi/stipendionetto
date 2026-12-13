import { describe, expect, it } from 'vitest'
import { DEFAULT_INPUT, calcolaStipendio, ralDaNettoMensile } from './stipendio'
import { TETTO_RIENTRO, quotaTassataRientro, redditoImponibileRientro } from './rientro'
import { leggiStatoUrl, scriviStatoUrl } from './urlState'

describe('quote del rientro dei cervelli', () => {
  it('percentuali tassate per regime', () => {
    expect(quotaTassataRientro('no', 'lombardia')).toBe(100)
    expect(quotaTassataRientro('nuovo', 'lombardia')).toBe(50)
    expect(quotaTassataRientro('nuovoFigli', 'lombardia')).toBe(40)
    expect(quotaTassataRientro('previgente', 'lombardia')).toBe(30)
    expect(quotaTassataRientro('previgente', 'campania')).toBe(10)
    expect(quotaTassataRientro('previgente', 'sicilia')).toBe(10)
    expect(quotaTassataRientro('previgenteProroga', 'campania')).toBe(50)
    expect(quotaTassataRientro('previgenteProroga3', 'lombardia')).toBe(10)
  })

  it('nuovo regime: oltre 600.000 € si torna a tassare per intero', () => {
    expect(redditoImponibileRientro(1_000_000, 'nuovo', 'lombardia')).toBe(TETTO_RIENTRO / 2 + 400_000)
    expect(redditoImponibileRientro(1_000_000, 'nuovoFigli', 'lombardia')).toBe(240_000 + 400_000)
    // il vecchio regime non ha tetto
    expect(redditoImponibileRientro(1_000_000, 'previgente', 'lombardia')).toBe(300_000)
  })
})

describe('calcolaStipendio con rientro dei cervelli', () => {
  it('senza regime il risultato non cambia', () => {
    const r = calcolaStipendio(DEFAULT_INPUT)
    expect(r.quotaEsenteRientro).toBe(0)
    expect(r.imponibileIrpef).toBe(r.imponibile)
  })

  it('RAL 60.000 Lombardia, nuovo regime 50% (calcolo a mano)', () => {
    const r = calcolaStipendio({ ...DEFAULT_INPUT, ral: 60_000, rientro: 'nuovo' })
    const ordinario = calcolaStipendio({ ...DEFAULT_INPUT, ral: 60_000 })
    // INPS invariato: 9,19% + 1% sopra 56.224
    expect(r.contributiInps).toBeCloseTo(5_551.76, 1)
    expect(r.contributiInps).toBe(ordinario.contributiInps)
    expect(r.imponibile).toBeCloseTo(54_448.24, 1)
    expect(r.imponibileIrpef).toBeCloseTo(27_224.12, 1)
    expect(r.quotaEsenteRientro).toBeCloseTo(27_224.12, 1)
    expect(r.irpefLorda).toBeCloseTo(6_261.55, 1)
    // detrazione lavoro sul reddito ridotto: 1.910 + 1.190 × (28.000 − 27.224,12) / 13.000 + 65
    expect(r.detrazioneLavoro).toBeCloseTo(2_046.02, 1)
    // ulteriore detrazione cuneo: soglia sul reddito pieno (54k) → niente
    expect(r.detrazioneCuneo).toBe(0)
    expect(r.irpefNetta).toBeCloseTo(4_215.53, 1)
    // addizionali sulla base ridotta: Lombardia 1,23/1,58/1,72 e comunale 0,8%
    const addReg = 15_000 * 0.0123 + (27_224.12 - 15_000) * 0.0158
    expect(r.addizionaleRegionale).toBeCloseTo(addReg, 1)
    expect(r.addizionaleComunale).toBeCloseTo(27_224.12 * 0.008, 1)
    expect(r.trattamentoIntegrativo).toBe(0)
    expect(r.nettoAnnuo).toBeGreaterThan(ordinario.nettoAnnuo + 6_000)
  })

  it('cuneo fiscale: la detrazione da 1.000 € guarda al reddito pieno', () => {
    // RAL 30.000: reddito pieno 27.243 (tra 20k e 32k) → 1.000 € anche se la base ridotta è 13.621
    const r = calcolaStipendio({ ...DEFAULT_INPUT, ral: 30_000, rientro: 'nuovo' })
    expect(r.imponibileIrpef).toBeLessThan(15_000)
    expect(r.detrazioneCuneo).toBe(1_000)
    expect(r.bonusCuneo).toBe(0)
  })

  it('somma esente del cuneo: percentuale del reddito pieno applicata alla sola quota tassata', () => {
    const r = calcolaStipendio({ ...DEFAULT_INPUT, ral: 18_000, rientro: 'nuovo' })
    // reddito pieno ~16.346 (tra 15k e 20k) → 4,8% sulla metà tassata
    expect(r.bonusCuneo).toBeCloseTo(r.imponibileIrpef * 0.048, 1)
  })

  it('trattamento integrativo: la soglia di 28.000 € include la quota esente', () => {
    // RAL 40.000: base ridotta ~18k, ma il reddito pieno ~36k supera i 28k → niente bonus
    const r = calcolaStipendio({ ...DEFAULT_INPUT, ral: 40_000, rientro: 'nuovo' })
    expect(r.imponibileIrpef).toBeLessThan(28_000)
    expect(r.trattamentoIntegrativo).toBe(0)
  })

  it('il vecchio regime al Sud tassa solo il 10%', () => {
    const r = calcolaStipendio({ ...DEFAULT_INPUT, ral: 50_000, regione: 'campania', rientro: 'previgente' })
    expect(r.imponibileIrpef).toBeCloseTo(r.imponibile * 0.1, 1)
  })

  it('da 20.000 € in su il netto con il regime supera quello ordinario e cresce con la RAL', () => {
    for (const rientro of ['nuovo', 'nuovoFigli', 'previgente', 'previgenteProroga', 'previgenteProroga3'] as const) {
      let prev = 0
      for (let ral = 20_000; ral <= 700_000; ral += 2_500) {
        const conRegime = calcolaStipendio({ ...DEFAULT_INPUT, ral, rientro }).nettoAnnuo
        const ordinario = calcolaStipendio({ ...DEFAULT_INPUT, ral }).nettoAnnuo
        expect(conRegime).toBeGreaterThan(ordinario)
        expect(conRegime).toBeGreaterThan(prev)
        prev = conRegime
      }
    }
  })

  it('redditi molto bassi: con IRPEF lorda dimezzata si perde il trattamento integrativo', () => {
    // RAL 10.000: imposta lorda sul reddito ridotto sotto la detrazione lavoro − 75 € → niente bonus
    const r = calcolaStipendio({ ...DEFAULT_INPUT, ral: 10_000, rientro: 'nuovo' })
    expect(calcolaStipendio({ ...DEFAULT_INPUT, ral: 10_000 }).trattamentoIntegrativo).toBe(1_200)
    expect(r.trattamentoIntegrativo).toBe(0)
  })

  it('netto → lordo funziona anche con il regime', () => {
    const base = { ...DEFAULT_INPUT, rientro: 'nuovo' as const }
    const { ral: _ral, ...resto } = base
    const ral = ralDaNettoMensile(3_000, resto)
    expect(calcolaStipendio({ ...base, ral }).nettoMensile).toBeCloseTo(3_000, 0)
    expect(ral).toBeLessThan(ralDaNettoMensile(3_000, { ...resto, rientro: 'no' }))
  })
})

describe('URL', () => {
  it('salva e rilegge il regime', () => {
    const q = scriviStatoUrl({ ...DEFAULT_INPUT, rientro: 'nuovoFigli' }, 'lordo', 0)
    expect(q).toContain('rc=nuovoFigli')
    expect(leggiStatoUrl(q).input.rientro).toBe('nuovoFigli')
    expect(scriviStatoUrl(DEFAULT_INPUT, 'lordo', 0)).not.toContain('rc=')
    expect(leggiStatoUrl('?rc=boh').input.rientro).toBeUndefined()
  })
})
