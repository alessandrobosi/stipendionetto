import { useEffect, useMemo, useState } from 'react'
import { Breakdown } from './components/Breakdown'
import { CalculatorForm } from './components/CalculatorForm'
import { Faq } from './components/Faq'
import { MobileBar } from './components/MobileBar'
import { RalTable } from './components/RalTable'
import { ResultCard } from './components/ResultCard'
import { VibeCheck } from './components/VibeCheck'
import { Breadcrumb, IndiceNetto, IndiceRal, LinkPopolari, NettoFondo, NettoHero, RalDettaglio, RalFondo, RalHero } from './components/PagineSeo'
import type { Pagina } from './lib/pagine'
import { ANNO, DEFAULT_INPUT, calcolaStipendio, ralDaNettoMensile, type InputStipendio } from './lib/stipendio'
import { leggiStatoUrl, scriviStatoUrl, type Modalita } from './lib/urlState'

function Header({ home }: { home: boolean }) {
  const a = (h: string) => (home ? h : `/${h}`)
  return (
    <header className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-5 py-5">
      <a href="/" className="font-display text-xl font-bold tracking-tight" aria-label="StipendioNetto, home">
        Stipendio<span className="text-lime">Netto</span>
        <span className="text-pink">.</span>
      </a>
      <nav aria-label="Sezioni" className="hidden items-center gap-6 text-sm text-white/70 md:flex">
        <a href="#calcolatore" className="hover:text-lime">Calcolatore</a>
        <a href="/stipendio-netto/" className="hover:text-lime">Netto per RAL</a>
        <a href="/ral-per-netto/" className="hover:text-lime">Da netto a lordo</a>
        <a href={a('#faq')} className="hover:text-lime">FAQ</a>
      </nav>
      <span className="rounded-full border border-lime/40 bg-lime/10 px-3 py-1 text-xs font-semibold whitespace-nowrap text-lime">
        IRPEF {ANNO} aggiornata ✨
      </span>
    </header>
  )
}

function Hero() {
  return (
    <section className="mx-auto max-w-6xl px-5 pt-8 pb-10 text-center md:pt-14">
      <p className="mb-4 text-sm font-medium tracking-[0.2em] text-muted uppercase">Calcolo stipendio netto {ANNO}</p>
      <h1 className="mx-auto max-w-3xl text-4xl leading-[1.05] font-bold tracking-tight md:text-6xl">
        Quanto ti entra <span className="text-neon">davvero</span> in tasca? 💸
      </h1>
      <p className="mx-auto mt-5 max-w-xl text-lg text-muted">
        Metti la RAL, ti diciamo il netto al mese. Oppure il contrario. Niente pubblicità, niente sbatti.
      </p>
      <ul className="mt-8 flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-sm text-white/60">
        {['Risultato in tempo reale', 'Calcolo spiegato passo passo', 'Nessun dato salvato'].map((t) => (
          <li key={t} className="flex items-center gap-2">
            <svg viewBox="0 0 20 20" className="h-4 w-4 shrink-0 text-lime" fill="currentColor" aria-hidden>
              <path d="M16.7 5.3a1 1 0 0 1 0 1.4l-8 8a1 1 0 0 1-1.4 0l-4-4a1 1 0 1 1 1.4-1.4L8 12.6l7.3-7.3a1 1 0 0 1 1.4 0z" />
            </svg>
            {t}
          </li>
        ))}
      </ul>
    </section>
  )
}

function Footer() {
  return (
    <footer className="border-t border-line">
      <div className="mx-auto grid max-w-6xl gap-6 px-5 py-10 text-sm text-muted md:grid-cols-[1fr_auto]">
        <div>
          <p className="font-display text-lg font-bold text-white">
            Stipendio<span className="text-lime">Netto</span>
            <span className="text-pink">.</span>
          </p>
          <p className="mt-2 max-w-xl">
            Calcolatore dello stipendio netto {ANNO} per lavoratori dipendenti in Italia. I risultati sono stime basate sulla normativa
            fiscale vigente e non sostituiscono la busta paga o il parere di un consulente del lavoro.
          </p>
        </div>
        <nav aria-label="Link utili" className="flex flex-col gap-2 md:items-end">
          <a href="/" className="hover:text-lime">Calcola il netto</a>
          <a href="/stipendio-netto/" className="hover:text-lime">Tabella netto per RAL</a>
          <a href="/ral-per-netto/" className="hover:text-lime">Che RAL serve per un netto</a>
          <a href="/#faq" className="hover:text-lime">Domande frequenti</a>
          <a href="/privacy/" className="hover:text-lime">Privacy policy</a>
          <a href="/privacy/#cookie" className="hover:text-lime">Cookie policy: zero cookie 🍪🚫</a>
          <span>Fatto in Italia 🇮🇹 · {ANNO}</span>
        </nav>
      </div>
    </footer>
  )
}

export default function App({ pagina = { tipo: 'home' } }: { pagina?: Pagina }) {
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
        Vai al calcolatore
      </a>
      <Header home={home} />
      {!home && <Breadcrumb pagina={pagina} />}
      <main>
        {home && <Hero />}
        {pagina.tipo === 'ral' && <RalHero ral={pagina.ral} />}
        {pagina.tipo === 'netto' && <NettoHero netto={pagina.netto} />}
        {pagina.tipo === 'indice-ral' && <IndiceRal />}
        {pagina.tipo === 'indice-netto' && <IndiceNetto />}
        {pagina.tipo === 'ral' && <RalDettaglio ral={pagina.ral} />}
        {!home && (
          <h2 className="mx-auto max-w-6xl px-5 pb-6 text-2xl font-bold tracking-tight md:text-3xl">
            Calcola il tuo netto esatto 🧮
          </h2>
        )}
        <section id="calcolatore" aria-label="Calcolatore" className="mx-auto grid max-w-6xl scroll-mt-6 items-start gap-6 px-5 pb-20 lg:grid-cols-[1.15fr_1fr]">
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
        {pagina.tipo === 'ral' && <RalFondo ral={pagina.ral} />}
        {pagina.tipo === 'netto' && <NettoFondo netto={pagina.netto} />}
        <LinkPopolari />
        {home && <Faq />}
      </main>
      <Footer />
      <MobileBar
        valore={modalita === 'netto' ? risultato.ral : risultato.nettoMensile}
        etichetta={modalita === 'netto' ? 'RAL da chiedere' : 'Netto al mese'}
      />
    </>
  )
}
