import { assicuraTabella, CONSERVAZIONE_GIORNI, type D1, type Env } from './_db'

/**
 * GET /statistiche: pagina con i numeri del contatore di eventi.
 * Protetta da password (Basic Auth): utente qualsiasi, password = variabile STATS_PASSWORD su Cloudflare Pages.
 */

type Riga = Record<string, string | number | null>

const esc = (v: unknown) =>
  String(v ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]!)
const num = (n: unknown) => Number(n ?? 0).toLocaleString('it-IT')

function confronta(a: string, b: string): boolean {
  if (a.length !== b.length) return false
  let r = 0
  for (let i = 0; i < a.length; i++) r |= a.charCodeAt(i) ^ b.charCodeAt(i)
  return r === 0
}

function autorizzato(request: Request, password: string): boolean {
  const h = request.headers.get('authorization') ?? ''
  if (!h.startsWith('Basic ')) return false
  try {
    // Decodifica in UTF-8, così funzionano anche password con accenti
    const bytes = Uint8Array.from(atob(h.slice(6).trim()), (c) => c.charCodeAt(0))
    const dec = new TextDecoder().decode(bytes)
    return confronta(dec.slice(dec.indexOf(':') + 1).trim(), password.trim())
  } catch {
    return false
  }
}

type Calcolo = { visita: string | null; verso: string; ral: number; netto: number | null; mensilita: number | null; regione: string; contratto: string; apprendista: number; anno_parziale: number; figli: number | null; coniuge: number; welfare: number; rientro: string }

const euro = (n: number) => `${Math.round(n).toLocaleString('it-IT')} €`
const media = (xs: number[]) => (xs.length ? xs.reduce((a, b) => a + b, 0) / xs.length : 0)
function mediana(xs: number[]): number {
  if (!xs.length) return 0
  const s = [...xs].sort((a, b) => a - b)
  const m = s.length >> 1
  return s.length % 2 ? s[m] : (s[m - 1] + s[m]) / 2
}

const NOMI_RIENTRO: Record<string, string> = {
  no: 'Nessuno',
  nuovo: 'Nuovo regime (dal 2024)',
  nuovoFigli: 'Nuovo regime con figli',
  previgente: 'Regime previgente',
  previgenteProroga: 'Previgente con proroga',
  previgenteProroga3: 'Previgente con proroga (3 figli)',
}

/** Tabella "gruppo → quanti, RAL media, RAL mediana, netto mensile medio" */
function tabellaStipendi(titolo: string, nomeGruppo: string, calcoli: Calcolo[], gruppo: (c: Calcolo) => string, perRal = false): string {
  const mappa = new Map<string, Calcolo[]>()
  for (const c of calcoli) {
    const k = gruppo(c)
    mappa.set(k, [...(mappa.get(k) ?? []), c])
  }
  const righe = [...mappa.entries()].sort((a, b) => (perRal ? Math.min(...a[1].map((c) => c.ral)) - Math.min(...b[1].map((c) => c.ral)) : b[1].length - a[1].length))
  const max = Math.max(1, ...righe.map(([, cs]) => cs.length))
  const corpo = righe.length
    ? righe
        .map(([k, cs]) => {
          const ral = cs.map((c) => c.ral)
          const netti = cs.map((c) => c.netto ?? 0).filter((n) => n > 0)
          return `<tr><td>${esc(k)}</td><td class="n"><div class="bar" style="width:${(cs.length / max) * 100}%"></div><span>${num(cs.length)}</span></td><td class="r">${euro(media(ral))}</td><td class="r">${euro(mediana(ral))}</td><td class="r">${netti.length ? euro(media(netti)) : '—'}</td></tr>`
        })
        .join('')
    : '<tr><td colspan="5" class="muted">Ancora nessun dato in questo periodo.</td></tr>'
  return `<section><h2>${titolo}</h2><table><thead><tr><th>${nomeGruppo}</th><th class="r">Calcoli</th><th class="r">RAL media</th><th class="r">RAL mediana</th><th class="r">Netto mensile medio</th></tr></thead><tbody>${corpo}</tbody></table></section>`
}

const HEADERS = {
  'content-type': 'text/html; charset=utf-8',
  'cache-control': 'no-store',
  'x-robots-tag': 'noindex, nofollow',
}

async function q(db: D1, sql: string, ...v: unknown[]): Promise<Riga[]> {
  return (await db.prepare(sql).bind(...v).all<Riga>()).results
}

/** Tabella con barra proporzionale sull'ultima colonna (il conteggio) */
function tabella(titolo: string, intestazioni: string[], righe: Riga[], chiavi: string[], nota = ''): string {
  const max = Math.max(1, ...righe.map((r) => Number(r.n ?? 0)))
  const corpo = righe.length
    ? righe
        .map(
          (r) =>
            `<tr>${chiavi.map((k) => `<td>${esc(r[k]) || '<span class="muted">—</span>'}</td>`).join('')}<td class="n"><div class="bar" style="width:${(Number(r.n) / max) * 100}%"></div><span>${num(r.n)}</span></td></tr>`,
        )
        .join('')
    : `<tr><td colspan="${chiavi.length + 1}" class="muted">Ancora nessun dato in questo periodo.</td></tr>`
  return `<section><h2>${titolo}</h2>${nota ? `<p class="muted">${nota}</p>` : ''}<table><thead><tr>${intestazioni.map((h) => `<th>${h}</th>`).join('')}</tr></thead><tbody>${corpo}</tbody></table></section>`
}

export const onRequestGet = async ({ request, env }: { request: Request; env: Env }): Promise<Response> => {
  if (!env.STATS_PASSWORD) return new Response('Statistiche non configurate: manca la variabile STATS_PASSWORD.', { status: 503, headers: HEADERS })
  if (!autorizzato(request, env.STATS_PASSWORD)) {
    return new Response('Password richiesta', { status: 401, headers: { ...HEADERS, 'www-authenticate': 'Basic realm="Statistiche nettoinbusta", charset="UTF-8"' } })
  }
  const db = env.DB
  if (!db) return new Response('Statistiche non configurate: manca il database D1 collegato come DB.', { status: 503, headers: HEADERS })
  await assicuraTabella(db)

  const url = new URL(request.url)
  const giorni = [1, 7, 30, 90, 365].includes(Number(url.searchParams.get('giorni'))) ? Number(url.searchParams.get('giorni')) : 7
  const da = Date.now() - giorni * 86_400_000

  const [tot, perNome, perGiorno, clic, calcoli, pagine, disp, paesi, lingue] = await Promise.all([
    q(db, "SELECT COUNT(*) n FROM eventi WHERE ts >= ?", da),
    q(db, 'SELECT nome, COUNT(*) n FROM eventi WHERE ts >= ? GROUP BY nome', da),
    q(
      db,
      "SELECT giorno, SUM(nome = 'calcolo') calcoli, SUM(nome <> 'calcolo') clic, COUNT(*) n FROM eventi WHERE ts >= ? GROUP BY giorno ORDER BY giorno DESC LIMIT 400",
      da,
    ),
    q(db, "SELECT nome, etichetta, destinazione, COUNT(*) n FROM eventi WHERE ts >= ? AND nome <> 'calcolo' GROUP BY nome, etichetta, destinazione ORDER BY n DESC LIMIT 60", da),
    q(db, "SELECT etichetta, COUNT(*) n FROM eventi WHERE ts >= ? AND nome = 'calcolo' GROUP BY etichetta ORDER BY n DESC LIMIT 40", da),
    q(db, 'SELECT pagina, COUNT(*) n FROM eventi WHERE ts >= ? GROUP BY pagina ORDER BY n DESC LIMIT 25', da),
    q(db, 'SELECT dispositivo, COUNT(*) n FROM eventi WHERE ts >= ? GROUP BY dispositivo ORDER BY n DESC', da),
    q(db, 'SELECT paese, COUNT(*) n FROM eventi WHERE ts >= ? GROUP BY paese ORDER BY n DESC LIMIT 15', da),
    q(db, 'SELECT lingua, COUNT(*) n FROM eventi WHERE ts >= ? GROUP BY lingua ORDER BY n DESC', da),
  ])
  // Valori dei calcoli: escludiamo RAL fuori scala (prove o errori di battitura) dalle medie
  const calcoliTutti = (await q(db, 'SELECT visita, verso, ral, netto, mensilita, regione, contratto, apprendista, anno_parziale, figli, coniuge, welfare, rientro FROM calcoli WHERE ts >= ? ORDER BY ts DESC LIMIT 50000', da)) as unknown as Calcolo[]
  // Un solo calcolo per visita: l'ultimo (la query è in ordine dal più recente), così chi prova tanti valori conta una volta
  const visteVisite = new Set<string>()
  const ultimi = calcoliTutti.filter((c) => {
    if (!c.visita) return true
    if (visteVisite.has(c.visita)) return false
    visteVisite.add(c.visita)
    return true
  })
  const cv = ultimi.filter((c) => c.ral >= 5_000 && c.ral <= 300_000)
  const ralCv = cv.map((c) => c.ral)
  const nettiCv = cv.map((c) => c.netto ?? 0).filter((n) => n > 0)
  const fascia = (r: number) => (r >= 100_000 ? '100.000 € e oltre' : `${(Math.floor(r / 5_000) * 5_000).toLocaleString('it-IT')}–${(Math.floor(r / 5_000) * 5_000 + 5_000).toLocaleString('it-IT')} €`)
  const sezioneStipendi = `
<section><h2>Stipendi inseriti</h2>
<p class="muted">Valori inseriti nel calcolatore, salvati in forma anonima e arrotondati (RAL a 500 €, netto a 10 €). Per ogni visita conta solo l\u2019ultimo calcolo fatto (${num(calcoliTutti.length)} calcoli in totale, ${num(ultimi.length)} visite). Sono escluse le RAL sotto 5.000 € o sopra 300.000 € (${num(ultimi.length - cv.length)}). Chi usa il sito non è un campione rappresentativo dei lavoratori italiani.</p>
<div class="kpi">${(
    [
      ['Visite con un calcolo valido', num(cv.length)],
      ['RAL media', euro(media(ralCv))],
      ['RAL mediana', euro(mediana(ralCv))],
      ['Netto mensile medio', euro(media(nettiCv))],
      ['Netto mensile mediano', euro(mediana(nettiCv))],
    ] as [string, string][]
  )
    .map(([t, v]) => `<div><small>${t}</small><b>${v}</b></div>`)
    .join('')}</div></section>
${tabellaStipendi('Per fascia di RAL', 'Fascia', cv, (c) => fascia(c.ral), true)}
${tabellaStipendi('Per regione', 'Regione', cv, (c) => c.regione || '—')}
${tabellaStipendi('Per tipo di contratto', 'Contratto', cv, (c) => (c.apprendista ? `${c.contratto} (apprendista)` : c.contratto))}
${tabellaStipendi('Per mensilità', 'Mensilità', cv, (c) => String(c.mensilita ?? '—'))}
${tabellaStipendi('Rientro dei cervelli', 'Regime', cv, (c) => NOMI_RIENTRO[c.rientro] ?? c.rientro)}
${tabellaStipendi('Famiglia', 'Situazione', cv, (c) => [c.coniuge ? 'coniuge a carico' : '', c.figli ? `${c.figli} figli a carico` : ''].filter(Boolean).join(', ') || 'nessun familiare a carico')}
${tabellaStipendi('Cosa cercano', 'Verso del calcolo', cv, (c) => (c.verso === 'netto' ? 'Dal netto desiderato alla RAL' : 'Dalla RAL al netto'))}`

  // Quanto "giocano" col calcolatore: calcoli e azioni per visita
  const perVisita = await q(
    db,
    "SELECT visita, SUM(nome = 'calcolo') calcoli, COUNT(*) azioni FROM eventi WHERE ts >= ? AND visita IS NOT NULL GROUP BY visita",
    da,
  )
  // Provenienza e zona per visita (la prima provenienza esterna della visita; "interno" non conta)
  const fonti = await q(
    db,
    "SELECT fonte, COUNT(*) n FROM (SELECT visita, COALESCE(MAX(CASE WHEN provenienza NOT IN ('', 'interno') THEN provenienza END), 'sconosciuta') fonte FROM eventi WHERE ts >= ? AND visita IS NOT NULL GROUP BY visita) GROUP BY fonte ORDER BY n DESC LIMIT 30",
    da,
  )
  const nomeFonte = (f: string) => {
    if (f === 'diretto') return 'Diretto (link copiato, app come WhatsApp/Instagram, preferiti)'
    if (f === 'sconosciuta') return 'Sconosciuta (dati prima di questa funzione)'
    if (f.startsWith('utm:')) return `Campagna: ${f.slice(4)}`
    if (/(^|\.)google\./.test(f)) return `Google (${f})`
    if (/bing\.com|duckduckgo|ecosia|yahoo|qwant/.test(f)) return `Motore di ricerca (${f})`
    if (/chatgpt|openai|perplexity|claude\.ai|gemini|copilot/.test(f)) return `Assistente AI (${f})`
    if (/facebook|instagram|t\.co$|x\.com|twitter|linkedin|reddit|tiktok|threads/.test(f)) return `Social (${f})`
    return f
  }
  const righeFonti = fonti.map((r) => ({ fonte: nomeFonte(String(r.fonte)), n: r.n }))
  const zone = await q(
    db,
    "SELECT zona, COUNT(*) n FROM (SELECT visita, MAX(paese) || CASE WHEN MAX(area) IS NOT NULL AND MAX(area) <> '' THEN ' · ' || MAX(area) ELSE '' END zona FROM eventi WHERE ts >= ? AND visita IS NOT NULL GROUP BY visita) GROUP BY zona ORDER BY n DESC LIMIT 25",
    da,
  )

  const conCalcolo = perVisita.filter((r) => Number(r.calcoli) > 0)
  const calcoliPerVisita = conCalcolo.map((r) => Number(r.calcoli))
  const azioniPerVisita = perVisita.map((r) => Number(r.azioni))
  const fasceCambi: [string, (n: number) => boolean][] = [
    ['1 calcolo', (n) => n === 1],
    ['2-3 calcoli', (n) => n >= 2 && n <= 3],
    ['4-10 calcoli', (n) => n >= 4 && n <= 10],
    ['11-25 calcoli', (n) => n >= 11 && n <= 25],
    ['più di 25 calcoli', (n) => n > 25],
  ]
  const righeCambi = fasceCambi.map(([f, test]) => ({ fascia: f, n: calcoliPerVisita.filter(test).length }))
  const dec = (n: number) => n.toLocaleString('it-IT', { maximumFractionDigits: 1 })
  const sezioneUtenti = `
<section><h2>Visite e cambi</h2>
<p class="muted">Una visita è una persona che apre una pagina del sito (se ricarica la pagina conta come nuova visita). I cambi sono i calcoli: ogni volta che modifica un valore e si ferma qualche secondo.</p>
<div class="kpi">${(
    [
      ['Visite con almeno un\u2019azione', num(perVisita.length)],
      ['Visite con almeno un calcolo', num(conCalcolo.length)],
      ['Calcoli per visita (media)', dec(media(calcoliPerVisita))],
      ['Calcoli per visita (mediana)', dec(mediana(calcoliPerVisita))],
      ['Azioni per visita (media)', dec(media(azioniPerVisita))],
    ] as [string, string][]
  )
    .map(([t, v]) => `<div><small>${t}</small><b>${v}</b></div>`)
    .join('')}</div></section>
${tabella('Da dove arrivano', ['Provenienza', 'Visite'], righeFonti as unknown as Riga[], ['fonte'], 'Solo il nome del sito da cui arriva il visitatore, mai l\u2019indirizzo completo. Molte app (WhatsApp, Telegram, Instagram) non dicono da dove arriva il link e risultano come Diretto.')}
${tabella('Zona', ['Paese · regione', 'Visite'], zone, ['zona'], 'Zona approssimativa ricavata da Cloudflare dalla connessione, senza salvare l\u2019indirizzo IP.')}
${tabella('Quanti cambi fa ogni visita', ['Calcoli nella visita', 'Visite'], righeCambi as unknown as Riga[], ['fascia'], 'Solo visite con almeno un calcolo.')}`

  const quanti = (nome: string) => Number(perNome.find((r) => r.nome === nome)?.n ?? 0)
  const kpi: [string, number][] = [
    ['Eventi totali', Number(tot[0]?.n ?? 0)],
    ['Calcoli', quanti('calcolo')],
    ['Clic su link', quanti('link')],
    ['Clic su pulsanti', quanti('pulsante')],
    ['Clic "Offrimi un caffè"', quanti('caffe')],
    ['Cambi lingua', quanti('lingua')],
    ['Condivisioni', quanti('condividi')],
  ]
  const periodi = [1, 7, 30, 90, 365]
    .map((g) => `<a href="?giorni=${g}" class="${g === giorni ? 'on' : ''}">${g === 1 ? 'Ultime 24 ore' : `${g} giorni`}</a>`)
    .join('')

  const html = `<!doctype html><html lang="it"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="robots" content="noindex,nofollow">
<title>Statistiche clic · nettoinbusta.com</title>
<style>
:root{color-scheme:dark}*{box-sizing:border-box}body{margin:0;font:15px/1.45 system-ui,-apple-system,Segoe UI,Roboto,sans-serif;background:#0b0b12;color:#ececf3}
main{max-width:1100px;margin:auto;padding:24px 18px 60px}h1{font-size:26px;margin:0 0 4px}h1 span{color:#c6ff3d}h2{font-size:18px;margin:34px 0 8px}
.muted{color:#9a9aab;font-size:13px}.periodi{display:flex;flex-wrap:wrap;gap:8px;margin:18px 0}.periodi a{color:#ececf3;text-decoration:none;border:1px solid #2a2a3a;border-radius:999px;padding:6px 14px;font-size:13px}
.periodi a.on{background:#c6ff3d;color:#0b0b12;border-color:#c6ff3d;font-weight:600}.kpi{display:grid;grid-template-columns:repeat(auto-fit,minmax(150px,1fr));gap:10px}
.kpi div{background:#14141f;border:1px solid #232333;border-radius:14px;padding:14px}.kpi b{display:block;font-size:26px}.kpi small{color:#9a9aab}
table{width:100%;border-collapse:collapse;background:#14141f;border:1px solid #232333;border-radius:14px;overflow:hidden}th,td{text-align:left;padding:8px 12px;border-bottom:1px solid #1f1f2e;vertical-align:top;font-size:14px}
th{color:#9a9aab;font-weight:500;font-size:12px;text-transform:uppercase;letter-spacing:.04em}td.n{position:relative;width:170px;text-align:right;font-variant-numeric:tabular-nums}
.bar{position:absolute;left:0;top:6px;bottom:6px;background:linear-gradient(90deg,#c6ff3d33,#3de2ff33);border-radius:6px}td.n span{position:relative}th.r,td.r{text-align:right;font-variant-numeric:tabular-nums;white-space:nowrap}
.grid2{display:grid;grid-template-columns:repeat(auto-fit,minmax(300px,1fr));gap:0 18px}
</style></head><body><main>
<h1>Statistiche <span>clic</span></h1>
<p class="muted">Contatore anonimo e senza cookie di nettoinbusta.com. Le visite e le pagine viste sono su Cloudflare Web Analytics; qui ci sono le azioni. Una <em>visita</em> è una pagina aperta in cui qualcuno ha fatto almeno un\u2019azione (contata dal 13 dicembre 2026 sera; non riconosce la stessa persona tra visite diverse). I <em>calcoli</em> contano ogni volta che si cambia un valore e ci si ferma qualche secondo, quindi una sola persona ne fa spesso parecchi. Orari in UTC, dati conservati ${CONSERVAZIONE_GIORNI} giorni.</p>
<nav class="periodi">${periodi}</nav>
<div class="kpi">${kpi.map(([t, n]) => `<div><small>${t}</small><b>${num(n)}</b></div>`).join('')}</div>
${sezioneUtenti}
${sezioneStipendi}
${tabella('Cosa cliccano', ['Tipo', 'Elemento', 'Dove porta', 'Clic'], clic, ['nome', 'etichetta', 'destinazione'], '"Dove porta" è la pagina o il sito di destinazione per i link, oppure attiva/disattiva per gli interruttori.')}
${tabella('Calcoli fatti', ['Verso e fascia di RAL', 'Calcoli'], calcoli, ['etichetta'], 'Un calcolo viene contato quando l’utente smette di modificare i valori per qualche secondo. La RAL è arrotondata a fasce di 5.000 €.')}
${tabella('Giorno per giorno', ['Giorno', 'Calcoli', 'Clic', 'Totale'], perGiorno, ['giorno', 'calcoli', 'clic'])}
<div class="grid2">
${tabella('Pagine', ['Pagina', 'Eventi'], pagine, ['pagina'])}
${tabella('Dispositivo', ['Dispositivo', 'Eventi'], disp, ['dispositivo'])}
${tabella('Paese', ['Paese', 'Eventi'], paesi, ['paese'])}
${tabella('Lingua del sito', ['Lingua', 'Eventi'], lingue, ['lingua'])}
</div>
</main></body></html>`
  return new Response(html, { headers: HEADERS })
}
