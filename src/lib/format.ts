const eur = new Intl.NumberFormat('it-IT', { style: 'currency', currency: 'EUR', maximumFractionDigits: 0, useGrouping: 'always' })
const eur2 = new Intl.NumberFormat('it-IT', { style: 'currency', currency: 'EUR', minimumFractionDigits: 2, maximumFractionDigits: 2, useGrouping: 'always' })
const num = new Intl.NumberFormat('it-IT', { maximumFractionDigits: 0, useGrouping: 'always' })

export const formatEuro = (n: number) => eur.format(n)
export const formatEuroCent = (n: number) => eur2.format(n)
export const formatNumero = (n: number) => num.format(n)
export const formatPercent = (n: number) => `${n.toLocaleString('it-IT', { maximumFractionDigits: 1 })}%`
