/**
 * Quali pagine per RAL e per netto chiediamo a Google di indicizzare.
 *
 * Dicembre 2026: Google ha scansionato 279 pagine e ne ha scartate 230 ("Pagina scansionata, ma attualmente non
 * indicizzata"), perché le pagine per singolo importo erano quasi uguali tra loro. Teniamo indicizzabili solo gli
 * importi più cercati; le altre pagine restano raggiungibili (link condivisi, calcolatore) con noindex e fuori dalla sitemap.
 * Per riaprirne una basta aggiungere l'importo qui.
 */
const range = (da: number, a: number, passo: number) => Array.from({ length: Math.floor((a - da) / passo) + 1 }, (_, i) => da + i * passo)

export const RAL_INDICIZZATE = [...range(15_000, 50_000, 1_000), ...range(55_000, 100_000, 5_000), 120_000, 150_000, 200_000]
export const RAL_INDICIZZATE_EN = [20_000, 25_000, 30_000, 35_000, 40_000, 45_000, 50_000, 55_000, 60_000, 70_000, 80_000, 90_000, 100_000, 120_000, 150_000]
export const NETTO_INDICIZZATI = [1_000, ...range(1_200, 2_500, 100), 3_000, 3_500, 4_000, 5_000]

export function indicizzata(p: { tipo: string; ral?: number; netto?: number }, lingua: string = 'it'): boolean {
  if (p.tipo === 'ral') return (lingua === 'en' ? RAL_INDICIZZATE_EN : RAL_INDICIZZATE).includes(p.ral!)
  if (p.tipo === 'netto') return NETTO_INDICIZZATI.includes(p.netto!)
  return true
}

/** L'importo stesso più quelli indicizzati vicini: così i link interni portano solo a pagine che vogliamo su Google */
export function viciniIndicizzati(lista: number[], valore: number, quanti: number): number[] {
  const tutti = [...new Set([...lista, valore])].sort((a, b) => a - b)
  const i = tutti.indexOf(valore)
  const da = Math.max(0, Math.min(i - quanti, tutti.length - 2 * quanti - 1))
  return tutti.slice(da, da + 2 * quanti + 1)
}
