/**
 * Lingue del sito. L'italiano resta la lingua principale (URL senza prefisso);
 * inglese, spagnolo e tedesco hanno la home tradotta sotto /en/, /es/, /de/.
 * La lingua dipende solo dall'URL: niente cookie né localStorage.
 */
export type Lingua = 'it' | 'en' | 'es' | 'de'

export interface InfoLingua {
  codice: Lingua
  /** Locale per numeri e date (Intl) */
  locale: string
  /** Valore per og:locale */
  ogLocale: string
  /** Nome della lingua nella lingua stessa */
  nome: string
  /** Percorso della home in questa lingua */
  home: string
}

export const LINGUE: InfoLingua[] = [
  { codice: 'it', locale: 'it-IT', ogLocale: 'it_IT', nome: 'Italiano', home: '/' },
  { codice: 'en', locale: 'en-GB', ogLocale: 'en_GB', nome: 'English', home: '/en/' },
  { codice: 'es', locale: 'es-ES', ogLocale: 'es_ES', nome: 'Español', home: '/es/' },
  { codice: 'de', locale: 'de-DE', ogLocale: 'de_DE', nome: 'Deutsch', home: '/de/' },
]

export const LINGUE_ESTERE = LINGUE.filter((l) => l.codice !== 'it')

export const infoLingua = (l: Lingua): InfoLingua => LINGUE.find((x) => x.codice === l)!

/** Riconosce la lingua dal percorso: /en/, /es/, /de/ (con o senza index.html); tutto il resto è italiano. */
export function linguaDaPath(pathname: string): Lingua {
  const m = /^\/(en|es|de)(\/|$)/.exec(pathname)
  return m ? (m[1] as Lingua) : 'it'
}
