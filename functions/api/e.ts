import { assicuraTabella, CONSERVAZIONE_GIORNI, type Env } from '../_db'

/**
 * POST /api/e: riceve un evento anonimo dal sito (vedi src/lib/tracciamento.ts) e lo salva in D1.
 * Non salva IP, user agent, cookie o identificativi: solo azione, pagina, lingua, mobile/desktop e paese.
 */

const BOT = /bot|crawl|spider|slurp|headless|lighthouse|preview|facebookexternalhit|curl|wget|python|node-fetch/i
const MAX = 80

function campo(v: unknown): string {
  // oxlint-disable-next-line no-control-regex -- togliamo i caratteri di controllo
  return typeof v === 'string' ? v.replace(/[\u0000-\u001f]/g, '').trim().slice(0, MAX) : ''
}

export const onRequestPost = async ({ request, env }: { request: Request; env: Env }): Promise<Response> => {
  const ok = new Response(null, { status: 204 })
  const db = env.DB
  if (!db) return ok
  // Solo dal nostro sito e non dai bot
  const origin = request.headers.get('origin')
  if (origin && new URL(origin).host !== new URL(request.url).host) return ok
  if (BOT.test(request.headers.get('user-agent') ?? '')) return ok
  if (Number(request.headers.get('content-length') ?? 0) > 2000) return ok

  let d: Record<string, unknown>
  try {
    d = (await request.json()) as Record<string, unknown>
  } catch {
    return ok
  }
  const nome = campo(d.n)
  if (!/^[a-z][a-z0-9_-]{0,30}$/.test(nome)) return ok
  const dispositivo = d.m === 'mobile' ? 'mobile' : 'desktop'
  const cf = (request as Request & { cf?: { country?: string; region?: string } }).cf
  const ora = Date.now()
  const visita = /^[a-z0-9]{4,12}$/.test(String(d.v ?? '')) ? String(d.v) : null

  try {
    await assicuraTabella(db)
    await db
      .prepare('INSERT INTO eventi (ts, giorno, nome, etichetta, destinazione, pagina, lingua, dispositivo, paese, visita, provenienza, area) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)')
      .bind(ora, new Date(ora).toISOString().slice(0, 10), nome, campo(d.l), campo(d.t), campo(d.p), campo(d.lg), dispositivo, campo(cf?.country).slice(0, 2), visita, campo(d.r).toLowerCase().slice(0, 60), campo(cf?.region).slice(0, 40))
      .run()
    // Valori del calcolo (già arrotondati dal sito) per le medie degli stipendi
    const v = nome === 'calcolo' && d.d && typeof d.d === 'object' ? (d.d as Record<string, unknown>) : null
    if (v) {
      const intero = (x: unknown, min: number, max: number) => {
        const n = Math.round(Number(x))
        return Number.isFinite(n) && n >= min && n <= max ? n : null
      }
      const bool = (x: unknown) => (x === true ? 1 : 0)
      const ral = intero(v.ral, 0, 10_000_000)
      if (ral !== null) {
        await db
          .prepare(
            'INSERT INTO calcoli (ts, giorno, verso, ral, netto, mensilita, regione, contratto, apprendista, anno_parziale, figli, coniuge, welfare, rientro, lingua, dispositivo, paese, visita) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)',
          )
          .bind(
            ora,
            new Date(ora).toISOString().slice(0, 10),
            v.verso === 'netto' ? 'netto' : 'lordo',
            Math.round(ral / 500) * 500,
            intero(v.netto, 0, 1_000_000),
            intero(v.mensilita, 12, 16),
            campo(v.regione).slice(0, 30),
            v.contratto === 'determinato' ? 'determinato' : 'indeterminato',
            bool(v.apprendista),
            bool(v.annoParziale),
            intero(v.figli, 0, 20),
            bool(v.coniuge),
            bool(v.welfare),
            campo(v.rientro).slice(0, 20) || 'no',
            campo(d.lg),
            dispositivo,
            campo(cf?.country).slice(0, 2),
            visita,
          )
          .run()
      }
    }
    // Ogni tanto cancella gli eventi più vecchi del periodo di conservazione
    if (Math.random() < 0.01) {
      const limite = ora - CONSERVAZIONE_GIORNI * 86_400_000
      await db.prepare('DELETE FROM eventi WHERE ts < ?').bind(limite).run()
      await db.prepare('DELETE FROM calcoli WHERE ts < ?').bind(limite).run()
    }
  } catch {
    // Una statistica persa non è un problema
  }
  return ok
}
