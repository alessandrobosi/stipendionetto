/** Tipi minimi di D1 (evitiamo la dipendenza da @cloudflare/workers-types) */
export interface D1Result<T> { results: T[] }
export interface D1Stmt {
  bind(...v: unknown[]): D1Stmt
  run(): Promise<unknown>
  all<T = Record<string, unknown>>(): Promise<D1Result<T>>
}
export interface D1 {
  prepare(sql: string): D1Stmt
  exec(sql: string): Promise<unknown>
}
export interface Env {
  /** Database D1 "nettoinbusta-eventi", collegato al progetto Pages con il nome DB */
  DB?: D1
  /** Password della pagina /statistiche (variabile segreta su Cloudflare Pages) */
  STATS_PASSWORD?: string
}

/** Giorni dopo cui gli eventi vengono cancellati */
export const CONSERVAZIONE_GIORNI = 395

let pronto = false
export async function assicuraTabella(db: D1): Promise<void> {
  if (pronto) return
  await db.exec(
    'CREATE TABLE IF NOT EXISTS eventi (ts INTEGER NOT NULL, giorno TEXT NOT NULL, nome TEXT NOT NULL, etichetta TEXT, destinazione TEXT, pagina TEXT, lingua TEXT, dispositivo TEXT, paese TEXT);' +
      ' CREATE INDEX IF NOT EXISTS eventi_giorno ON eventi (giorno);' +
      ' CREATE TABLE IF NOT EXISTS calcoli (ts INTEGER NOT NULL, giorno TEXT NOT NULL, verso TEXT, ral INTEGER, netto INTEGER, mensilita INTEGER, regione TEXT, contratto TEXT, apprendista INTEGER, anno_parziale INTEGER, figli INTEGER, coniuge INTEGER, welfare INTEGER, rientro TEXT, lingua TEXT, dispositivo TEXT, paese TEXT);' +
      ' CREATE INDEX IF NOT EXISTS calcoli_ts ON calcoli (ts);',
  )
  // Colonna "visita" aggiunta dopo: su tabelle già esistenti la aggiungiamo (se c'è già, SQLite dà errore e lo ignoriamo)
  // Colonne aggiunte dopo la prima versione
  for (const [t, col] of [['eventi', 'visita'], ['calcoli', 'visita'], ['eventi', 'provenienza'], ['eventi', 'area']]) {
    try {
      await db.exec(`ALTER TABLE ${t} ADD COLUMN ${col} TEXT`)
    } catch {
      // già presente
    }
  }
  pronto = true
}
