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
    const dec = atob(h.slice(6))
    return confronta(dec.slice(dec.indexOf(':') + 1), password)
  } catch {
    return false
  }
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
    q(db, 'SELECT COUNT(*) n FROM eventi WHERE ts >= ?', da),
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
.bar{position:absolute;left:0;top:6px;bottom:6px;background:linear-gradient(90deg,#c6ff3d33,#3de2ff33);border-radius:6px}td.n span{position:relative}
.grid2{display:grid;grid-template-columns:repeat(auto-fit,minmax(300px,1fr));gap:0 18px}
</style></head><body><main>
<h1>Statistiche <span>clic</span></h1>
<p class="muted">Contatore anonimo e senza cookie di nettoinbusta.com. Le visite e le pagine viste sono su Cloudflare Web Analytics; qui ci sono le azioni. Orari in UTC, dati conservati ${CONSERVAZIONE_GIORNI} giorni.</p>
<nav class="periodi">${periodi}</nav>
<div class="kpi">${kpi.map(([t, n]) => `<div><small>${t}</small><b>${num(n)}</b></div>`).join('')}</div>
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
