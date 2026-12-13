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
 */
const VISITA = Math.random().toString(36).slice(2, 10)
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
