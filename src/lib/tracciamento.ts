/**
 * Contatore di eventi tutto nostro, senza cookie.
 *
 * Invia a /api/e (Pages Function su Cloudflare) solo il nome dell'azione, un'etichetta breve, la pagina e la lingua.
 * Nessun identificativo dell'utente: niente cookie, local storage, fingerprint o IP salvati.
 * I numeri si vedono su /statistiche (protetta da password).
 */

const ENDPOINT = '/api/e'

/**
 * Codice casuale della singola visita (pagina aperta), tenuto solo in memoria: non viene salvato sul dispositivo
 * e cambia a ogni caricamento, quindi non riconosce la persona tra una visita e l'altra.
 * Serve a contare le visite e a usare un solo calcolo per visita nelle medie degli stipendi.
 * Passando a un'altra pagina del sito (cambio lingua, link interni) il codice viaggia nel frammento #v=… dell'indirizzo,
 * che non arriva al server e viene tolto subito dalla barra degli indirizzi: così la stessa visita resta una visita.
 */
const RE_VISITA = /^#v=([a-z0-9]{4,12})$/
function leggiVisita(): string {
  const nuovo = Math.random().toString(36).slice(2, 10)
  if (typeof window === 'undefined') return nuovo
  const m = RE_VISITA.exec(window.location.hash)
  if (!m) return nuovo
  // Togli subito il frammento, così il link copiato o condiviso non porta con sé il codice
  try {
    window.history.replaceState(window.history.state, '', window.location.pathname + window.location.search)
  } catch {
    // niente
  }
  return m[1]
}
const VISITA = leggiVisita()

/**
 * Da dove arriva la visita: solo il nome del sito di provenienza (es. "google", "whatsapp"), mai l'indirizzo completo,
 * oppure utm_source se il link lo indica. "interno" = arriva da un'altra pagina di questo sito, "diretto" = nessuna provenienza.
 */
function leggiProvenienza(): string {
  if (typeof window === 'undefined') return ''
  try {
    const utm = new URLSearchParams(window.location.search).get('utm_source')
    if (utm) return `utm:${utm.toLowerCase().replace(/[^a-z0-9._-]/g, '').slice(0, 30)}`
    if (!document.referrer) return 'diretto'
    const host = new URL(document.referrer).hostname.replace(/^(www|m|l|lm|mobile)\./, '')
    if (host === window.location.hostname.replace(/^www\./, '')) return 'interno'
    return host.slice(0, 60)
  } catch {
    return ''
  }
}
const PROVENIENZA = leggiProvenienza()

/** Indirizzo interno con il codice della visita, per non contare come nuova visita il passaggio a un'altra pagina */
export function conVisita(url: string): string {
  if (!attivo()) return url
  try {
    const u = new URL(url, window.location.href)
    if (u.origin !== window.location.origin || u.hash) return url
    u.hash = `v=${VISITA}`
    return u.pathname + u.search + u.hash
  } catch {
    return url
  }
}
const MAX = 80

function attivo(): boolean {
  if (typeof window === 'undefined' || typeof navigator === 'undefined') return false
  // In sviluppo e in anteprima locale non c'è l'endpoint
  const h = window.location.hostname
  return h !== 'localhost' && h !== '127.0.0.1'
}

function pulisci(s: string | null | undefined): string {
  return (s ?? '').replace(/\s+/g, ' ').trim().slice(0, MAX)
}

/** Registra un evento. Non blocca mai la pagina: se l'invio fallisce non succede nulla. */
export function traccia(nome: string, etichetta = '', destinazione = '', dati?: Record<string, string | number | boolean>): void {
  if (!attivo()) return
  try {
    const corpo = JSON.stringify({
      n: pulisci(nome),
      l: pulisci(etichetta),
      t: pulisci(destinazione),
      v: VISITA,
      r: PROVENIENZA,
      p: window.location.pathname.slice(0, MAX),
      lg: document.documentElement.lang.slice(0, 5),
      m: window.innerWidth < 768 ? 'mobile' : 'desktop',
      ...(dati ? { d: dati } : {}),
    })
    const blob = new Blob([corpo], { type: 'application/json' })
    if (navigator.sendBeacon?.(ENDPOINT, blob)) return
    void fetch(ENDPOINT, { method: 'POST', body: corpo, keepalive: true, headers: { 'content-type': 'application/json' } }).catch(() => {})
  } catch {
    // Mai rompere il sito per una statistica
  }
}

/** Dove porta un link, in forma breve: percorso interno, #ancora o dominio esterno */
function destinazioneLink(a: HTMLAnchorElement): string {
  const raw = a.getAttribute('href') ?? ''
  if (raw.startsWith('#')) return raw
  try {
    const u = new URL(a.href, window.location.href)
    if (u.origin === window.location.origin) return u.pathname + (u.hash || '')
    return u.hostname
  } catch {
    return raw
  }
}

/** Testo leggibile dell'elemento cliccato */
function etichettaDi(el: HTMLElement): string {
  return pulisci(el.dataset.ev || el.getAttribute('aria-label') || el.textContent || el.getAttribute('title') || '')
}

/**
 * Ascolta tutti i clic su link e pulsanti del sito, con un solo listener.
 * Un elemento può dare un nome esplicito all'evento con data-ev="nome" (es. "caffe").
 */
export function avviaTracciamentoClic(): void {
  if (!attivo()) return
  document.addEventListener(
    'click',
    (e) => {
      const el = (e.target as Element | null)?.closest?.('a, button, [role="button"], summary')
      if (!(el instanceof HTMLElement)) return
      const nome = el.dataset.evNome || (el instanceof HTMLAnchorElement ? 'link' : 'pulsante')
      let dest = ''
      if (el instanceof HTMLAnchorElement) dest = destinazioneLink(el)
      else if (el.getAttribute('role') === 'switch') dest = el.getAttribute('aria-checked') === 'true' ? 'disattiva' : 'attiva'
      traccia(nome, etichettaDi(el), dest)
      // Link interno verso un'altra pagina, nella stessa scheda: porta con sé il codice della visita
      if (
        el instanceof HTMLAnchorElement &&
        !e.defaultPrevented &&
        e.button === 0 &&
        !e.metaKey && !e.ctrlKey && !e.shiftKey && !e.altKey &&
        (!el.target || el.target === '_self') &&
        !el.hasAttribute('download')
      ) {
        try {
          const u = new URL(el.href, window.location.href)
          if (u.origin === window.location.origin && !u.hash && u.pathname !== window.location.pathname) el.href = conVisita(el.href)
        } catch {
          // niente
        }
      }
    },
    { capture: true, passive: true },
  )
}

/** Fascia di RAL arrotondata a 5.000 €, per non salvare il dato esatto */
export function fasciaRal(ral: number): string {
  if (!Number.isFinite(ral) || ral <= 0) return '0'
  if (ral >= 150_000) return '150k+'
  const da = Math.floor(ral / 5_000) * 5
  return `${da}-${da + 5}k`
}

/** Arrotonda a un multiplo di passo (per salvare valori indicativi, mai quelli esatti) */
export const arrotonda = (n: number, passo: number) => (Number.isFinite(n) ? Math.round(n / passo) * passo : 0)
