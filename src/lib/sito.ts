/**
 * Username della pagina Buy Me a Coffee (quello che compare in https://buymeacoffee.com/<username>).
 * Finché è vuoto, il box "offrimi un caffè" e il link nel footer non vengono mostrati.
 * È un semplice link esterno: nessuno script o widget di terze parti viene caricato.
 */
export const BUY_ME_A_COFFEE_USERNAME = 'bosialessad'

export const linkCaffe = (username = BUY_ME_A_COFFEE_USERNAME) => (username ? `https://buymeacoffee.com/${encodeURIComponent(username)}` : null)
