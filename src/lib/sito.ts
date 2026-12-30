/**
 * Username della pagina Buy Me a Coffee (quello che compare in https://buymeacoffee.com/<username>).
 * Finché è vuoto, il box "offrimi un caffè" e il link nel footer non vengono mostrati.
 * È un semplice link esterno: nessuno script o widget di terze parti viene caricato.
 */
export const BUY_ME_A_COFFEE_USERNAME = 'bosialessad'

export const linkCaffe = (username = BUY_ME_A_COFFEE_USERNAME) => (username ? `https://buymeacoffee.com/${encodeURIComponent(username)}` : null)

/** Profili ufficiali del sito (sameAs nei dati strutturati) */
export const PROFILI = ['https://www.youtube.com/@nettoinbusta_it', 'https://www.instagram.com/nettoinbusta/', 'https://github.com/alessandrobosi/stipendionetto']

/**
 * Data dell'ultimo cambiamento vero dei contenuti (testi, regole, tabelle), usata in sitemap e dati strutturati.
 * Si aggiorna a mano: se cambiasse a ogni pubblicazione, Google smetterebbe di fidarsi della data.
 */
export const DATA_CONTENUTI = '2026-12-30'
