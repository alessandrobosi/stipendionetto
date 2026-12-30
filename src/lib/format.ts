/**
 * Formattazione di importi e percentuali nella lingua della pagina.
 * La lingua si imposta una volta prima del render (main.tsx sul client, entry-server.tsx in build):
 * ogni pagina è in una sola lingua, quindi basta uno stato a livello di modulo.
 */
let locale = 'it-IT'
let eur: Intl.NumberFormat
let eur2: Intl.NumberFormat
let num: Intl.NumberFormat

export function impostaLocale(l: string) {
  locale = l
  eur = new Intl.NumberFormat(l, { style: 'currency', currency: 'EUR', maximumFractionDigits: 0, useGrouping: 'always' })
  eur2 = new Intl.NumberFormat(l, { style: 'currency', currency: 'EUR', minimumFractionDigits: 2, maximumFractionDigits: 2, useGrouping: 'always' })
  num = new Intl.NumberFormat(l, { maximumFractionDigits: 0, useGrouping: 'always' })
}
impostaLocale('it-IT')

export const localeCorrente = () => locale
export const formatEuro = (n: number) => eur.format(n)
export const formatEuroCent = (n: number) => eur2.format(n)
export const formatNumero = (n: number) => num.format(n)
/** Percentuale con l'articolo giusto: "il 60%", "l'80,6%", "del 12%", "dell'82%" */
export const percentoCon = (articolo: 'il' | 'del', n: number) => {
  const t = formatPercent(n)
  const vocale = /^(8|11(?!\d))/.test(t)
  return articolo === 'il' ? `${vocale ? "l'" : 'il '}${t}` : `${vocale ? "dell'" : 'del '}${t}`
}
export const formatPercent = (n: number) => `${n.toLocaleString(locale, { maximumFractionDigits: 1 })}%`
