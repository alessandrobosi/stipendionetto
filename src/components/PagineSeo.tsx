/**
 * Sezioni statiche delle pagine per singola RAL, per netto mensile e degli indici.
 * Il testo in apertura risponde subito alla domanda, così è facile da citare per Google e per i motori generativi.
 */
import type { ReactNode } from 'react'
import { ANNO } from '../lib/stipendio'
import { useLingua, useT } from '../i18n'
import { indiceRalPer, pathRalPer } from '../i18n/percorsi'
import { formatEuro, formatNumero, formatPercent } from '../lib/format'
import { PATH_CLASSIFICA, PATH_METODO } from '../lib/classifica'
import { PATH_2027, PATH_GUIDE, pathAumento, pathConfronto, pathGuida } from '../lib/guide'
import {
  IPOTESI,
  NETTO_PAGINE,
  NETTO_POPOLARI,
  PATH_INDICE_NETTO,
  PATH_INDICE_RAL,
  RAL_PAGINE,
  RAL_POPOLARI,
  datiNetto,
  datiRal,
  faqNetto,
  faqRal,
  metaPagina,
  pathNetto,
  pathRal,
  rispostaNetto,
  rispostaRal,
  type Faq,
  type Pagina,
} from '../lib/pagine'

const AGGIORNATO = `dicembre ${ANNO}`

export function Breadcrumb({ pagina }: { pagina: Pagina }) {
  const b = metaPagina(pagina).breadcrumb
  return (
    <nav aria-label="Percorso" className="mx-auto max-w-6xl px-5 pt-2 text-sm text-muted">
      <ol className="flex flex-wrap items-center gap-1.5">
        {b.map((x, i) => (
          <li key={x.path} className="flex items-center gap-1.5">
            {i > 0 && <span aria-hidden>/</span>}
            {i === b.length - 1 ? <span aria-current="page" className="text-paper/80">{x.nome}</span> : <a href={x.path} className="hover:text-lime">{x.nome}</a>}
          </li>
        ))}
      </ol>
    </nav>
  )
}

export function Box({ children }: { children: ReactNode }) {
  return <div className="glass mt-8 overflow-x-auto">{children}</div>
}

export function Sezione({ id, titolo, sottotitolo, children }: { id: string; titolo: string; sottotitolo?: ReactNode; children: ReactNode }) {
  return (
    <section id={id} aria-labelledby={`titolo-${id}`} className="mx-auto max-w-6xl scroll-mt-6 px-5 pb-16">
      <h2 id={`titolo-${id}`} className="text-3xl md:text-4xl">{titolo}</h2>
      {sottotitolo && <p className="mt-2 text-muted">{sottotitolo}</p>}
      {children}
    </section>
  )
}

export const th = 'px-5 py-3.5 font-medium'
export const td = 'px-5 py-3 tabular-nums'

export function HeroRisposta({ h1, risposta, sotto, chip }: { h1: string; risposta: ReactNode; sotto: ReactNode; chip: ReactNode }) {
  return (
    <section className="mx-auto max-w-6xl px-5 pt-6 pb-10">
      <h1 className="max-w-4xl text-4xl md:text-6xl">{h1}</h1>
      <div className="glass mt-6 max-w-4xl rounded-xl p-6 md:p-8">
        <div className="flex flex-wrap gap-3">{chip}</div>
        <p className="mt-5 text-lg leading-relaxed text-paper md:text-xl">{risposta}</p>
        <p className="mt-3 text-sm text-muted">{sotto}</p>
      </div>
    </section>
  )
}

export function Chip({ valore, etichetta, forte }: { valore: string; etichetta: string; forte?: boolean }) {
  return (
    <div className={`rounded-lg border px-4 py-3 ${forte ? 'border-lime' : 'border-line'}`}>
      <p className={`font-display text-2xl font-semibold tabular-nums md:text-3xl ${forte ? 'text-lime' : ''}`}>{valore}</p>
      <p className="text-xs text-muted">{etichetta}</p>
    </div>
  )
}

export function ListaFaq({ faq, titolo = 'Domande frequenti' }: { faq: Faq[]; titolo?: string }) {
  return (
    <section id="faq" aria-labelledby="titolo-faq" className="mx-auto max-w-6xl scroll-mt-6 px-5 pb-24">
      <h2 id="titolo-faq" className="text-4xl md:text-5xl">{titolo}</h2>
      <div className="mt-8 max-w-3xl divide-y divide-line border-y border-line">
        {faq.map((f) => (
          <details key={f.domanda} className="group">
            <summary className="flex cursor-pointer list-none items-center justify-between gap-4 py-5 font-medium hover:text-lime [&::-webkit-details-marker]:hidden">
              <h3 className="text-base md:text-lg">{f.domanda}</h3>
              <span className="shrink-0 font-display text-xl text-muted transition group-open:rotate-45" aria-hidden>+</span>
            </summary>
            <p className="max-w-2xl pb-6 leading-relaxed text-paper/75">{f.risposta}</p>
          </details>
        ))}
      </div>
    </section>
  )
}

/** Link interni a pagine vicine o popolari */
export function Collegamenti({ titolo, link }: { titolo: string; link: { href: string; testo: string; attivo?: boolean }[] }) {
  return (
    <Sezione id="collegamenti" titolo={titolo}>
      <ul className="mt-6 flex flex-wrap gap-2">
        {link.map((l) => (
          <li key={l.href}>
            <a
              href={l.href}
              aria-current={l.attivo ? 'page' : undefined}
              className={`inline-block rounded-md border px-4 py-2 text-sm font-semibold transition ${l.attivo ? 'border-lime bg-lime text-ink' : 'border-line text-paper/80 hover:border-lime hover:text-lime'}`}
            >
              {l.testo}
            </a>
          </li>
        ))}
      </ul>
    </Sezione>
  )
}

export function vicine<T extends number>(lista: T[], valore: T, quante: number) {
  const i = lista.indexOf(valore)
  const da = Math.max(0, Math.min(i - quante, lista.length - 2 * quante - 1))
  return lista.slice(da, da + 2 * quante + 1)
}

/* ---------- Pagina per singola RAL ---------- */

export function RalHero({ ral }: { ral: number }) {
  const d = datiRal(ral)
  return (
    <HeroRisposta
      h1={metaPagina({ tipo: 'ral', ral }).h1}
      chip={
        <>
          <Chip forte valore={formatEuro(d.mensile13)} etichetta="netto al mese su 13 mensilità" />
          <Chip valore={formatEuro(d.mensile14)} etichetta="netto al mese su 14 mensilità" />
          <Chip valore={formatEuro(d.r13.nettoAnnuo)} etichetta="netto all'anno" />
        </>
      }
      risposta={<strong className="font-semibold">{rispostaRal(d)}</strong>}
      sotto={
        <>
          Stima per un {IPOTESI}. A seconda della regione il netto su 13 mensilità va da {formatEuro(d.min.mensile13)} a {formatEuro(d.max.mensile13)}. Regole fiscali {ANNO}, aggiornato a {AGGIORNATO}. Per il tuo caso esatto usa il calcolatore qui sotto. <a href={PATH_METODO} className="underline underline-offset-2 hover:text-lime">Metodo e fonti</a>.
        </>
      }
    />
  )
}

export function RalDettaglio({ ral }: { ral: number }) {
  const d = datiRal(ral)
  const r = d.r13
  const k = formatNumero(ral)
  const righe: [string, number, string?][] = [
    ['RAL (retribuzione annua lorda)', r.ral],
    ['Contributi INPS a carico del dipendente', -r.contributiInps, ral > 56_224 ? '9,19% + 1% oltre 56.224 €' : '9,19%'],
    ['Imponibile IRPEF', r.imponibile],
    ['IRPEF lorda (23% / 33% / 43%)', -r.irpefLorda],
    ['Detrazione per lavoro dipendente', r.detrazioneLavoro],
    ['Detrazione cuneo fiscale', r.detrazioneCuneo],
    ['IRPEF netta', -r.irpefNetta],
    ['Addizionale regionale (Lombardia)', -r.addizionaleRegionale],
    ['Addizionale comunale (0,8%)', -r.addizionaleComunale],
    ['Trattamento integrativo', r.trattamentoIntegrativo],
    ['Somma esente cuneo fiscale', r.bonusCuneo],
  ]
  return (
    <>
      <Sezione id="calcolo" titolo={`Come si calcola il netto di ${k} euro di RAL`} sottotitolo={`Calcolo passo passo per il ${ANNO}, ${IPOTESI}.`}>
        <Box>
          <table className="w-full min-w-[30rem] text-left">
            <caption className="sr-only">Calcolo dello stipendio netto con RAL di {k} euro</caption>
            <tbody>
              {righe
                .filter(([, v], i) => i < 4 || i === 6 || Math.abs(v) > 0)
                .map(([nome, v, nota]) => (
                  <tr key={nome} className="border-b border-line/50">
                    <th scope="row" className="px-5 py-3 font-normal text-paper/80">
                      {nome}
                      {nota && <span className="block text-xs text-muted">{nota}</span>}
                    </th>
                    <td className={`${td} text-right font-display font-semibold ${v > 0 && nome !== 'RAL (retribuzione annua lorda)' && nome !== 'Imponibile IRPEF' ? 'text-lime' : ''}`}>
                      {v < 0 ? '− ' : nome.startsWith('Detrazione') || nome.startsWith('Tratt') || nome.startsWith('Somma') ? '+ ' : ''}
                      {formatEuro(Math.abs(v))}
                    </td>
                  </tr>
                ))}
              <tr>
                <th scope="row" className="px-5 py-4 font-display text-lg font-semibold">Netto annuo</th>
                <td className={`${td} text-right font-display text-lg font-semibold text-lime`}>{formatEuro(r.nettoAnnuo)}</td>
              </tr>
            </tbody>
          </table>
        </Box>
        <p className="mt-4 text-sm text-muted">
          Le detrazioni riducono l'IRPEF lorda e non si sommano al netto: l'IRPEF netta è già al netto delle detrazioni. Trattenute totali {formatEuro(d.trattenute)} ({formatPercent(d.aliquotaMedia)} della RAL), aliquota marginale effettiva {formatPercent(d.aliquotaMarginale)}.
        </p>
      </Sezione>

      <Sezione id="mensilita" titolo={`Netto mensile di ${k} euro su 12, 13 o 14 mensilità`}>
        <Box>
          <table className="w-full min-w-[26rem] text-left">
            <thead>
              <tr className="border-b border-line text-xs tracking-wide text-muted uppercase">
                <th scope="col" className={th}>Mensilità</th>
                <th scope="col" className={th}>Netto al mese</th>
                <th scope="col" className={th}>Netto all'anno</th>
              </tr>
            </thead>
            <tbody>
              {([[12, d.mensile12], [13, d.mensile13], [14, d.mensile14]] as const).map(([m, v]) => (
                <tr key={m} className="border-b border-line/50 last:border-0">
                  <th scope="row" className="px-5 py-3 font-display font-semibold">{m} mensilità</th>
                  <td className={`${td} font-display font-semibold ${m === 13 ? 'text-lime' : ''}`}>{formatEuro(v)}</td>
                  <td className={`${td} text-paper/80`}>{formatEuro(r.nettoAnnuo)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </Box>
      </Sezione>

      <Sezione id="regioni" titolo={`Netto di ${k} euro di RAL per regione`} sottotitolo={<>Cambia solo l'addizionale regionale (comunale fissa allo 0,8%). Ordinato dal netto più alto. <a href={PATH_CLASSIFICA} className="underline underline-offset-2 hover:text-lime">Classifica delle regioni</a></>}>
        <Box>
          <table className="w-full min-w-[30rem] text-left">
            <caption className="sr-only">Stipendio netto con RAL di {k} euro in ogni regione italiana</caption>
            <thead>
              <tr className="border-b border-line text-xs tracking-wide text-muted uppercase">
                <th scope="col" className={th}>Regione</th>
                <th scope="col" className={th}>Netto su 13</th>
                <th scope="col" className={th}>Netto su 14</th>
                <th scope="col" className={th}>Netto all'anno</th>
              </tr>
            </thead>
            <tbody>
              {d.regioni.map((x) => (
                <tr key={x.id} className="border-b border-line/50 last:border-0">
                  <th scope="row" className="px-5 py-3 font-medium">{x.nome}</th>
                  <td className={`${td} font-display font-semibold`}>{formatEuro(x.mensile13)}</td>
                  <td className={`${td} text-paper/80`}>{formatEuro(x.mensile14)}</td>
                  <td className={`${td} text-paper/80`}>{formatEuro(x.annuo)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </Box>
      </Sezione>
    </>
  )
}

export function RalFondo({ ral }: { ral: number }) {
  const d = datiRal(ral)
  return (
    <>
      <Collegamenti
        titolo="Confronta con altre RAL"
        link={[
          ...vicine(RAL_PAGINE, ral, 5).map((x) => ({ href: pathRal(x), testo: `RAL ${formatNumero(x)} €`, attivo: x === ral })),
          { href: PATH_INDICE_RAL, testo: 'Tutte le RAL →' },
        ]}
      />
      <ListaFaq faq={faqRal(d)} titolo={`Domande su ${formatNumero(ral)} euro di RAL`} />
    </>
  )
}

/* ---------- Pagina per netto mensile (netto → lordo) ---------- */

export function NettoHero({ netto }: { netto: number }) {
  const d = datiNetto(netto)
  return (
    <HeroRisposta
      h1={metaPagina({ tipo: 'netto', netto }).h1}
      chip={
        <>
          <Chip forte valore={formatEuro(d.ral13)} etichetta="RAL su 13 mensilità" />
          <Chip valore={formatEuro(d.ral14)} etichetta="RAL su 14 mensilità" />
          <Chip valore={formatEuro(netto * 13)} etichetta="netto all'anno (13 mensilità)" />
        </>
      }
      risposta={<strong className="font-semibold">{rispostaNetto(d)}</strong>}
      sotto={<>Stima per un {IPOTESI}. Regole fiscali {ANNO}, aggiornato a {AGGIORNATO}. Personalizza regione, mensilità e familiari nel calcolatore qui sotto. <a href={PATH_METODO} className="underline underline-offset-2 hover:text-lime">Metodo e fonti</a>.</>}
    />
  )
}

export function NettoFondo({ netto }: { netto: number }) {
  const d = datiNetto(netto)
  const lista = vicine(NETTO_PAGINE, netto, 5)
  return (
    <>
      <Sezione id="tabella-netto" titolo="RAL necessaria per netti vicini" sottotitolo={`Stime ${ANNO}, ${IPOTESI}.`}>
        <Box>
          <table className="w-full min-w-[28rem] text-left">
            <thead>
              <tr className="border-b border-line text-xs tracking-wide text-muted uppercase">
                <th scope="col" className={th}>Netto al mese</th>
                <th scope="col" className={th}>RAL su 13</th>
                <th scope="col" className={th}>RAL su 14</th>
              </tr>
            </thead>
            <tbody>
              {lista.map((n) => {
                const x = n === netto ? d : datiNetto(n)
                return (
                  <tr key={n} className={`border-b border-line/50 last:border-0 ${n === netto ? 'bg-lime/10' : ''}`}>
                    <th scope="row" className="px-5 py-3 font-display font-semibold">
                      {n === netto ? formatEuro(n) : <a href={pathNetto(n)} className="hover:text-lime">{formatEuro(n)}</a>}
                    </th>
                    <td className={`${td} font-display font-semibold`}>{formatEuro(x.ral13)}</td>
                    <td className={`${td} text-paper/80`}>{formatEuro(x.ral14)}</td>
                  </tr>
                )
              })}
            </tbody>
          </table>
        </Box>
      </Sezione>
      <Collegamenti
        titolo="Altri stipendi netti"
        link={[...lista.map((x) => ({ href: pathNetto(x), testo: `${formatNumero(x)} € netti`, attivo: x === netto })), { href: PATH_INDICE_NETTO, testo: 'Tutti i netti →' }]}
      />
      <ListaFaq faq={faqNetto(d)} titolo={`Domande su ${formatNumero(netto)} euro netti`} />
    </>
  )
}

/* ---------- Indici ---------- */

export function IndiceRal() {
  return (
    <>
      <section className="mx-auto max-w-6xl px-5 pt-6 pb-8">
        <h1 className="text-4xl md:text-6xl">{metaPagina({ tipo: 'indice-ral' }).h1}</h1>
        <p className="mt-4 max-w-3xl text-lg text-muted">
          Netto mensile e annuo per ogni RAL da 10.000 a 200.000 euro, calcolato con IRPEF, INPS, addizionali, detrazioni e cuneo fiscale {ANNO}. Stima per un {IPOTESI}. Apri una RAL per il calcolo passo passo e il confronto tra regioni.
        </p>
      </section>
      <Sezione id="tabella" titolo={`Tabella netto per RAL ${ANNO}`}>
        <Box>
          <table className="w-full min-w-[34rem] text-left">
            <caption className="sr-only">Stipendio netto per RAL da 10.000 a 200.000 euro</caption>
            <thead>
              <tr className="border-b border-line text-xs tracking-wide text-muted uppercase">
                <th scope="col" className={th}>RAL</th>
                <th scope="col" className={th}>Netto su 13</th>
                <th scope="col" className={th}>Netto su 14</th>
                <th scope="col" className={th}>Netto all'anno</th>
              </tr>
            </thead>
            <tbody>
              {RAL_PAGINE.map((ral) => {
                const d = datiRal(ral)
                return (
                  <tr key={ral} className="border-b border-line/50 last:border-0">
                    <th scope="row" className="px-5 py-3 font-display font-semibold">
                      <a href={pathRal(ral)} className="hover:text-lime">{formatEuro(ral)}</a>
                    </th>
                    <td className={`${td} font-display font-semibold`}>{formatEuro(d.mensile13)}</td>
                    <td className={`${td} text-paper/80`}>{formatEuro(d.mensile14)}</td>
                    <td className={`${td} text-paper/80`}>{formatEuro(d.r13.nettoAnnuo)}</td>
                  </tr>
                )
              })}
            </tbody>
          </table>
        </Box>
      </Sezione>
    </>
  )
}

export function IndiceNetto() {
  return (
    <>
      <section className="mx-auto max-w-6xl px-5 pt-6 pb-8">
        <h1 className="text-4xl md:text-6xl">{metaPagina({ tipo: 'indice-netto' }).h1}</h1>
        <p className="mt-4 max-w-3xl text-lg text-muted">
          La RAL da chiedere per ogni netto mensile da 1.000 a 5.000 euro, su 13 e 14 mensilità, con le regole fiscali {ANNO}. Stima per un {IPOTESI}.
        </p>
      </section>
      <Sezione id="tabella" titolo={`Tabella netto → lordo ${ANNO}`}>
        <Box>
          <table className="w-full min-w-[28rem] text-left">
            <caption className="sr-only">RAL necessaria per ogni netto mensile da 1.000 a 5.000 euro</caption>
            <thead>
              <tr className="border-b border-line text-xs tracking-wide text-muted uppercase">
                <th scope="col" className={th}>Netto al mese</th>
                <th scope="col" className={th}>RAL su 13</th>
                <th scope="col" className={th}>RAL su 14</th>
              </tr>
            </thead>
            <tbody>
              {NETTO_PAGINE.map((n) => {
                const d = datiNetto(n)
                return (
                  <tr key={n} className="border-b border-line/50 last:border-0">
                    <th scope="row" className="px-5 py-3 font-display font-semibold">
                      <a href={pathNetto(n)} className="hover:text-lime">{formatEuro(n)}</a>
                    </th>
                    <td className={`${td} font-display font-semibold`}>{formatEuro(d.ral13)}</td>
                    <td className={`${td} text-paper/80`}>{formatEuro(d.ral14)}</td>
                  </tr>
                )
              })}
            </tbody>
          </table>
        </Box>
      </Sezione>
    </>
  )
}

/** Link alle pagine più cercate: in fondo a ogni pagina, per il crawling e la navigazione */
export function LinkPopolari() {
  const t = useT().popolari
  const lingua = useLingua()
  // In inglese le pagine per RAL sono tradotte; quelle netto → lordo (e tutte in es/de) restano in italiano
  const ralIt = lingua !== 'it' && lingua !== 'en'
  return (
    <section aria-labelledby="titolo-popolari" className="mx-auto max-w-6xl px-5 pb-16">
      <h2 id="titolo-popolari" className="text-3xl md:text-4xl">{t.titolo}</h2>
      {t.nota && <p className="mt-2 text-muted">{t.nota}</p>}
      <div className="mt-6 grid gap-6 md:grid-cols-2">
        <div>
          <h3 className="mb-3 text-sm font-semibold tracking-wide text-muted uppercase">{t.nettoPerRal}</h3>
          <ul className="flex flex-wrap gap-2">
            {RAL_POPOLARI.map((x) => (
              <li key={x}>
                <a href={pathRalPer(lingua, x)} hrefLang={ralIt ? 'it' : undefined} className="inline-block rounded-md border border-line px-3 py-1.5 text-sm text-paper/80 transition hover:border-lime hover:text-lime">
                  {t.kLordi(formatNumero(x / 1000))}
                </a>
              </li>
            ))}
            <li><a href={indiceRalPer(lingua)} className="inline-block px-3 py-1.5 text-sm font-semibold text-lime">{t.tutte}</a></li>
          </ul>
        </div>
        <div>
          <h3 className="mb-3 text-sm font-semibold tracking-wide text-muted uppercase">{t.ralPerNetto}</h3>
          <ul className="flex flex-wrap gap-2">
            {NETTO_POPOLARI.map((x) => (
              <li key={x}>
                <a href={pathNetto(x)} hrefLang={t.nota ? 'it' : undefined} className="inline-block rounded-md border border-line px-3 py-1.5 text-sm text-paper/80 transition hover:border-lime hover:text-lime">
                  {t.netti(formatEuro(x))}
                </a>
              </li>
            ))}
            <li><a href={PATH_INDICE_NETTO} className="inline-block px-3 py-1.5 text-sm font-semibold text-lime">{t.tutti}</a></li>
          </ul>
        </div>
        {lingua === 'it' && (
          <div className="md:col-span-2">
            <h3 className="mb-3 text-sm font-semibold tracking-wide text-muted uppercase">Novità 2027, confronti e aumenti</h3>
            <ul className="flex flex-wrap gap-2">
              {[
                [PATH_2027, 'Stipendio netto 2027'],
                [pathGuida('irpef-under-30-2027'), 'IRPEF under 30'],
                [pathGuida('13-o-14-mensilita'), '13 o 14 mensilità'],
                [pathConfronto(25_000, 30_000), '25.000 o 30.000 €'],
                [pathConfronto(30_000, 35_000), '30.000 o 35.000 €'],
                ...[1_000, 2_000, 3_000, 5_000].map((x) => [pathAumento(x), `Aumento di ${formatNumero(x)} € lordi`]),
              ].map(([href, testo]) => (
                <li key={href}>
                  <a href={href} className="inline-block rounded-md border border-line px-3 py-1.5 text-sm text-paper/80 transition hover:border-lime hover:text-lime">{testo}</a>
                </li>
              ))}
              <li><a href={PATH_GUIDE} className="inline-block px-3 py-1.5 text-sm font-semibold text-lime">Tutte le guide →</a></li>
            </ul>
          </div>
        )}
      </div>
    </section>
  )
}
