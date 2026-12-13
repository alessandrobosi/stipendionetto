import { useEffect, useMemo, useRef, useState } from 'react'
import { Breakdown } from './components/Breakdown'
import { CalculatorForm } from './components/CalculatorForm'
import { Faq } from './components/Faq'
import { MobileBar } from './components/MobileBar'
import { RalTable } from './components/RalTable'
import { ResultCard } from './components/ResultCard'
import { VibeCheck } from './components/VibeCheck'
import { Breadcrumb, IndiceNetto, IndiceRal, LinkPopolari, NettoFondo, NettoHero, RalDettaglio, RalFondo, RalHero } from './components/PagineSeo'
import { Glossario } from './components/Glossario'
import { Supporto } from './components/Supporto'
import { BreadcrumbEn, IndiceRalEn, RalDettaglioEn, RalFondoEn, RalHeroEn } from './components/PagineEn'
import { indiceRalPer, pathEquivalente } from './i18n/percorsi'
import { LinguaContext, useLingua, useT } from './i18n'
import { LINGUE, type Lingua } from './i18n/lingue'
import type { Pagina } from './lib/pagine'
import { ANNO, DEFAULT_INPUT, calcolaStipendio, ralDaNettoMensile, type InputStipendio } from './lib/stipendio'
import { linkCaffe } from './lib/sito'
import { arrotonda, conVisita, fasciaRal, traccia } from './lib/tracciamento'
import { leggiStatoUrl, scriviStatoUrl, type Modalita } from './lib/urlState'

/** Selettore lingua: semplici link alle home tradotte (nessun cookie), mantenendo i valori del calcolo nella query */
function SelettoreLingua({ pagina }: { pagina: Pagina }) {
  const t = useT()
  const attuale = useLingua()
  return (
    <nav aria-label={t.header.lingueAria} className="flex items-center rounded-full border border-line bg-white/5 p-0.5 text-xs font-semibold">
      {LINGUE.map((l) => (
        <a
          key={l.codice}
          href={pathEquivalente(pagina, l.codice)}
          hrefLang={l.codice}
          data-ev-nome="lingua"
          lang={l.codice}
          title={l.nome}
          aria-current={l.codice === attuale ? 'true' : undefined}
          onClick={(e) => {
            if (l.codice === attuale) return
            e.preventDefault()
            window.location.href = conVisita(pathEquivalente(pagina, l.codice) + window.location.search)
          }}
          className={`rounded-full px-2 py-1 uppercase transition ${l.codice === attuale ? 'bg-white text-ink' : 'text-white/70 hover:text-lime'}`}
        >
          {l.codice}
        </a>
      ))}
    </nav>
  )
}

function Header({ pagina }: { pagina: Pagina }) {
  const home = pagina.tipo === 'home'
  const t = useT()
  const lingua = useLingua()
  const homePath = LINGUE.find((l) => l.codice === lingua)!.home
  const a = (h: string) => (home ? h : `${homePath}${h}`)
  return (
    <header className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-5 py-5">
      <a href={homePath} className="font-display text-xl font-bold tracking-tight" aria-label={t.header.brandAria}>
        Stipendio<span className="text-lime">Netto</span>
        <span className="text-pink">.</span>
      </a>
      <nav aria-label={t.header.navAria} className="hidden items-center gap-6 text-sm text-white/70 md:flex">
        <a href="#calcolatore" className="hover:text-lime">{t.header.calcolatore}</a>
        <a href={indiceRalPer(lingua)} className="hover:text-lime">{t.header.nettoPerRal}</a>
        <a href="/ral-per-netto/" className="hover:text-lime">{t.header.nettoALordo}</a>
        <a href={a('#faq')} className="hover:text-lime">{t.header.faq}</a>
      </nav>
      <div className="flex items-center gap-3">
        <span className="hidden rounded-full border border-lime/40 bg-lime/10 px-3 py-1 text-xs font-semibold whitespace-nowrap text-lime sm:inline-block">
          {t.header.badge(ANNO)}
        </span>
        <SelettoreLingua pagina={pagina} />
      </div>
    </header>
  )
}

function Hero() {
  const t = useT()
  return (
    <section className="mx-auto max-w-6xl px-5 pt-8 pb-10 text-center md:pt-14">
      {t.hero.avviso && (
        <p className="mb-5 inline-block rounded-full border border-pink/50 bg-pink/10 px-4 py-1.5 text-sm font-semibold text-pink">{t.hero.avviso}</p>
      )}
      <p className="mb-4 text-sm font-medium tracking-[0.2em] text-muted uppercase">{t.hero.kicker(ANNO)}</p>
      <h1 className="mx-auto max-w-3xl text-4xl leading-[1.05] font-bold tracking-tight md:text-6xl">{t.hero.h1}</h1>
      <p className="mx-auto mt-5 max-w-xl text-lg text-muted">{t.hero.sottotitolo}</p>
      {t.hero.expat && <p className="mx-auto mt-4 max-w-2xl text-base text-muted">{t.hero.expat}</p>}
      <ul className="mt-8 flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-sm text-white/60">
        {t.hero.punti.map((p) => (
          <li key={p} className="flex items-center gap-2">
            <svg viewBox="0 0 20 20" className="h-4 w-4 shrink-0 text-lime" fill="currentColor" aria-hidden>
              <path d="M16.7 5.3a1 1 0 0 1 0 1.4l-8 8a1 1 0 0 1-1.4 0l-4-4a1 1 0 1 1 1.4-1.4L8 12.6l7.3-7.3a1 1 0 0 1 1.4 0z" />
            </svg>
            {p}
          </li>
        ))}
      </ul>
    </section>
  )
}

function Footer() {
  const t = useT()
  const lingua = useLingua()
  const homePath = LINGUE.find((l) => l.codice === lingua)!.home
  const caffe = linkCaffe()
  return (
    <footer className="border-t border-line">
      <div className="mx-auto grid max-w-6xl gap-6 px-5 py-10 text-sm text-muted md:grid-cols-[1fr_auto]">
        <div>
          <p className="font-display text-lg font-bold text-white">
            Stipendio<span className="text-lime">Netto</span>
            <span className="text-pink">.</span>
          </p>
          <p className="mt-2 max-w-xl">{t.footer.descrizione(ANNO)}</p>
        </div>
        <nav aria-label={t.footer.navAria} className="flex flex-col gap-2 md:items-end">
          <a href={homePath} className="hover:text-lime">{t.footer.calcola}</a>
          <a href={indiceRalPer(lingua)} className="hover:text-lime">{t.footer.tabellaRal}</a>
          <a href="/ral-per-netto/" className="hover:text-lime">{t.footer.ralPerNetto}</a>
          <a href={`${homePath}#faq`} className="hover:text-lime">{t.footer.faq}</a>
          <a href="/privacy/" className="hover:text-lime">{t.footer.privacy}</a>
          <a href="/privacy/#cookie" className="hover:text-lime">{t.footer.cookie}</a>
          {caffe && (
            <a href={caffe} data-ev-nome="caffe" target="_blank" rel="noopener" className="hover:text-lime">{t.footer.caffe}</a>
          )}
          <span>{t.footer.fattoIn(ANNO)}</span>
        </nav>
      </div>
    </footer>
  )
}

export default function App({ pagina = { tipo: 'home' }, lingua = 'it' }: { pagina?: Pagina; lingua?: Lingua }) {
  return (
    <LinguaContext.Provider value={lingua}>
      <Contenuto pagina={lingua === 'it' || (lingua === 'en' && (pagina.tipo === 'ral' || pagina.tipo === 'indice-ral')) ? pagina : { tipo: 'home' }} />
    </LinguaContext.Provider>
  )
}

function Contenuto({ pagina }: { pagina: Pagina }) {
  const t = useT()
  const estera = useLingua() !== 'it'
  const [input, setInput] = useState<InputStipendio>(() => (pagina.tipo === 'ral' ? { ...DEFAULT_INPUT, ral: pagina.ral } : DEFAULT_INPUT))
  const [modalita, setModalita] = useState<Modalita>(pagina.tipo === 'netto' ? 'netto' : 'lordo')
  const [nettoTarget, setNettoTarget] = useState(pagina.tipo === 'netto' ? pagina.netto : 1_800)
  const home = pagina.tipo === 'home'
  const [urlLetto, setUrlLetto] = useState(false)

  // All'avvio carica eventuali parametri condivisi via link (dopo l'idratazione, per non creare differenze col prerender)
  useEffect(() => {
    const s = leggiStatoUrl(window.location.search)
    // oxlint-disable-next-line react/set-state-in-effect -- sincronizzazione una tantum con l'URL
    setInput((prev) => ({ ...prev, ...s.input }))
    if (s.modalita) setModalita(s.modalita)
    if (s.nettoTarget !== undefined) setNettoTarget(s.nettoTarget)
    setUrlLetto(true)
  }, [])

  // Tiene l'URL aggiornato, così il link è sempre condivisibile (sulle pagine statiche solo dopo una modifica)
  const [modificato, setModificato] = useState(false)
  useEffect(() => {
    if (!urlLetto || (!home && !modificato)) return
    const t = setTimeout(() => {
      window.history.replaceState(null, '', scriviStatoUrl(input, modalita, nettoTarget) + window.location.hash)
    }, 300)
    return () => clearTimeout(t)
  }, [input, modalita, nettoTarget, urlLetto, home, modificato])

  const risultato = useMemo(() => {
    if (modalita === 'lordo') return calcolaStipendio(input)
    const { ral: _ral, ...resto } = input
    void _ral
    return calcolaStipendio({ ...input, ral: ralDaNettoMensile(nettoTarget, resto) })
  }, [input, modalita, nettoTarget])

  // Statistica anonima: quando l'utente smette di modificare i valori per qualche secondo registriamo il calcolo,
  // con i valori arrotondati (RAL a 500 €, netto a 10 €) per le medie degli stipendi. Nessun identificativo.
  const ultimoInvio = useRef('')
  useEffect(() => {
    // Niente calcolo con il campo RAL vuoto o a metà digitazione
    if (!modificato || risultato.ral < 1_000) return
    const t = setTimeout(() => {
      const verso = modalita === 'netto' ? 'netto→lordo' : 'lordo→netto'
      const dati = {
        verso: modalita,
        ral: arrotonda(risultato.ral, 500),
        netto: arrotonda(risultato.nettoMensile, 10),
        mensilita: input.mensilita,
        regione: input.regione,
        contratto: input.contratto,
        apprendista: input.apprendista,
        annoParziale: input.giorni < 365,
        figli: input.figli,
        coniuge: input.coniugeACarico,
        welfare: input.welfare > 0,
        rientro: input.rientro ?? 'no',
      }
      const chiave = JSON.stringify(dati)
      if (chiave === ultimoInvio.current) return
      ultimoInvio.current = chiave
      traccia('calcolo', `${verso} · ${fasciaRal(risultato.ral)}`, input.rientro && input.rientro !== 'no' ? `rientro: ${input.rientro}` : input.regione, dati)
    }, 2500)
    return () => clearTimeout(t)
  }, [risultato, modalita, modificato, input])

  const aggiorna = (patch: Partial<InputStipendio>) => {
    setModificato(true)
    setInput((prev) => ({ ...prev, ...patch }))
  }
  const aggiornaNetto = (n: number) => {
    setModificato(true)
    setNettoTarget(n)
  }

  // Cambiando modalità si parte dal risultato attuale, così i numeri restano coerenti
  const cambiaModalita = (m: Modalita) => {
    if (m === modalita) return
    if (m === 'netto') setNettoTarget(Math.round(risultato.nettoMensile / 10) * 10)
    else aggiorna({ ral: Math.round(risultato.ral / 100) * 100 })
    setModalita(m)
  }

  const selezionaRal = (ral: number) => {
    setModalita('lordo')
    aggiorna({ ral })
    document.getElementById('calcolatore')?.scrollIntoView({ behavior: 'smooth', block: 'start' })
  }

  return (
    <>
      <a href="#calcolatore" className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:rounded-full focus:bg-lime focus:px-4 focus:py-2 focus:text-ink">
        {t.app.salta}
      </a>
      <Header pagina={pagina} />
      {!home && (estera ? <BreadcrumbEn pagina={pagina} /> : <Breadcrumb pagina={pagina} />)}
      <main>
        {home && <Hero />}
        {pagina.tipo === 'ral' && (estera ? <RalHeroEn ral={pagina.ral} /> : <RalHero ral={pagina.ral} />)}
        {pagina.tipo === 'netto' && <NettoHero netto={pagina.netto} />}
        {pagina.tipo === 'indice-ral' && (estera ? <IndiceRalEn /> : <IndiceRal />)}
        {pagina.tipo === 'indice-netto' && <IndiceNetto />}
        {pagina.tipo === 'ral' && (estera ? <RalDettaglioEn ral={pagina.ral} /> : <RalDettaglio ral={pagina.ral} />)}
        {!home && (
          <h2 className="mx-auto max-w-6xl px-5 pb-6 text-2xl font-bold tracking-tight md:text-3xl">
            {t.app.calcolaEsatto}
          </h2>
        )}
        <section id="calcolatore" aria-label={t.app.calcolatoreAria} className="mx-auto grid max-w-6xl scroll-mt-6 items-start gap-6 px-5 pb-20 lg:grid-cols-[1.15fr_1fr]">
          <CalculatorForm
            input={input}
            onChange={aggiorna}
            modalita={modalita}
            onModalita={cambiaModalita}
            nettoTarget={nettoTarget}
            onNettoTarget={aggiornaNetto}
          />
          <ResultCard risultato={risultato} mensilita={input.mensilita} modalita={modalita} />
        </section>
        {pagina.tipo !== 'ral' && <Breakdown risultato={risultato} input={input} />}
        {home && <VibeCheck risultato={risultato} mensilita={input.mensilita} />}
        {home && <RalTable input={input} ralAttuale={risultato.ral} onSeleziona={selezionaRal} />}
        {pagina.tipo === 'ral' && (estera ? <RalFondoEn ral={pagina.ral} /> : <RalFondo ral={pagina.ral} />)}
        {pagina.tipo === 'netto' && <NettoFondo netto={pagina.netto} />}
        <LinkPopolari />
        {home && estera && <Glossario />}
        {home && <Faq />}
        <Supporto />
      </main>
      <Footer />
      <MobileBar
        valore={modalita === 'netto' ? risultato.ral : risultato.nettoMensile}
        etichetta={modalita === 'netto' ? t.app.ralDaChiedere : t.app.nettoAlMese}
      />
    </>
  )
}
