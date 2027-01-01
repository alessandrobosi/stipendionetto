/** Sezioni delle pagine per RAL in inglese: stessa struttura delle pagine italiane (PagineSeo.tsx). */
import { ANNO, NOTA_DATI_2026_EN } from '../lib/stipendio'
import { formatEuro, formatPercent } from '../lib/format'
import { RAL_PAGINE, datiRal, type Pagina } from '../lib/pagine'
import {
  AGGIORNATO_EN,
  IPOTESI_EN,
  PATH_EN_INDICE_RAL,
  euroK,
  faqRalEn,
  metaPaginaEn,
  nomeRegioneEn,
  pathRalEn,
  rispostaRalEn,
} from '../lib/pagineEn'
import { Box, Chip, Collegamenti, HeroRisposta, ListaFaq, Sezione, td, th } from './PagineSeo'
import { RAL_INDICIZZATE_EN, viciniIndicizzati } from '../lib/indicizzate'
import { FONTE_STIPENDI, posizioneRalEn } from '../lib/contestoRal'

export function BreadcrumbEn({ pagina }: { pagina: Pagina }) {
  const b = metaPaginaEn(pagina).breadcrumb
  return (
    <nav aria-label="Breadcrumb" className="mx-auto max-w-6xl px-5 pt-2 text-sm text-muted">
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

export function RalHeroEn({ ral }: { ral: number }) {
  const d = datiRal(ral)
  return (
    <HeroRisposta
      h1={metaPaginaEn({ tipo: 'ral', ral }).h1}
      chip={
        <>
          <Chip forte valore={formatEuro(d.mensile13)} etichetta="net per month, 13 payments" />
          <Chip valore={formatEuro(d.mensile14)} etichetta="net per month, 14 payments" />
          <Chip valore={formatEuro(d.r13.nettoAnnuo)} etichetta="net per year" />
        </>
      }
      risposta={<strong className="font-semibold">{rispostaRalEn(d)}</strong>}
      sotto={
        <>
          Italian tax rules {ANNO}, estimate for {IPOTESI_EN}. Depending on the region, monthly net over 13 payments ranges from {formatEuro(d.min.mensile13)} to{' '}
          {formatEuro(d.max.mensile13)}. Updated {AGGIORNATO_EN}. {NOTA_DATI_2026_EN} For your exact case use the calculator below.
        </>
      }
    />
  )
}

export function RalDettaglioEn({ ral }: { ral: number }) {
  const d = datiRal(ral)
  const r = d.r13
  const k = euroK(ral)
  // [voce, importo con segno, nota, è un credito/bonus]
  const righe: [string, number, string?, boolean?][] = [
    ['Gross annual salary (RAL)', r.ral],
    ['Employee INPS contributions', -r.contributiInps, ral > 56_224 ? '9.19% + 1% above €56,224 (2026 threshold)' : '9.19%'],
    ['Taxable income for IRPEF', r.imponibile],
    ['Gross IRPEF (23% / 33% / 43%)', -r.irpefLorda],
    ['Employee tax credit', r.detrazioneLavoro, undefined, true],
    ['Tax wedge credit', r.detrazioneCuneo, undefined, true],
    ['Net IRPEF', -r.irpefNetta],
    ['Regional surcharge (Lombardy)', -r.addizionaleRegionale],
    ['Municipal surcharge (0.8%)', -r.addizionaleComunale],
    ['Trattamento integrativo (bonus)', r.trattamentoIntegrativo, undefined, true],
    ['Tax wedge tax-free amount', r.bonusCuneo, undefined, true],
  ]
  return (
    <>
      <Sezione id="contesto" titolo={`Is ${k} a good salary in Italy?`}>
        <div className="mt-4 max-w-3xl space-y-4 leading-relaxed text-paper/80">
          <p>{posizioneRalEn(ral)}</p>
          <p className="text-sm text-muted">
            Salary data for 2025: <a href={FONTE_STIPENDI.url} target="_blank" rel="noopener" className="underline underline-offset-2 hover:text-lime">{FONTE_STIPENDI.nome}</a>. The distribution thresholds also include variable pay.
          </p>
        </div>
      </Sezione>

      <Sezione id="calcolo" titolo={`How net pay on ${k} gross is calculated`} sottotitolo={`Step by step for ${ANNO}, ${IPOTESI_EN}.`}>
        <Box>
          <table className="w-full min-w-[30rem] text-left">
            <caption className="sr-only">Net salary calculation on {k} gross in Italy</caption>
            <tbody>
              {righe
                .filter(([, v], i) => i < 4 || i === 6 || Math.abs(v) > 0)
                .map(([nome, v, nota, credito]) => (
                  <tr key={nome} className="border-b border-line/50">
                    <th scope="row" className="px-5 py-3 font-normal text-paper/80">
                      {nome}
                      {nota && <span className="block text-xs text-muted">{nota}</span>}
                    </th>
                    <td className={`${td} text-right font-display font-semibold ${credito ? 'text-lime' : ''}`}>
                      {v < 0 ? '− ' : credito ? '+ ' : ''}
                      {formatEuro(Math.abs(v))}
                    </td>
                  </tr>
                ))}
              <tr>
                <th scope="row" className="px-5 py-4 font-display text-lg font-semibold">Net per year</th>
                <td className={`${td} text-right font-display text-lg font-semibold text-lime`}>{formatEuro(r.nettoAnnuo)}</td>
              </tr>
            </tbody>
          </table>
        </Box>
        <p className="mt-4 text-sm text-muted">
          Tax credits (detrazioni) reduce gross IRPEF and are not added to net pay: net IRPEF already includes them. Total deductions {formatEuro(d.trattenute)} (
          {formatPercent(d.aliquotaMedia)} of gross), effective marginal rate {formatPercent(d.aliquotaMarginale)}.
        </p>
      </Sezione>

      <Sezione id="mensilita" titolo={`Monthly net on ${k} over 12, 13 or 14 payments`}>
        <Box>
          <table className="w-full min-w-[26rem] text-left">
            <thead>
              <tr className="border-b border-line text-xs tracking-wide text-muted uppercase">
                <th scope="col" className={th}>Payments</th>
                <th scope="col" className={th}>Net per month</th>
                <th scope="col" className={th}>Net per year</th>
              </tr>
            </thead>
            <tbody>
              {([[12, d.mensile12], [13, d.mensile13], [14, d.mensile14]] as const).map(([m, v]) => (
                <tr key={m} className="border-b border-line/50 last:border-0">
                  <th scope="row" className="px-5 py-3 font-display font-semibold">{m} payments</th>
                  <td className={`${td} font-display font-semibold ${m === 13 ? 'text-lime' : ''}`}>{formatEuro(v)}</td>
                  <td className={`${td} text-paper/80`}>{formatEuro(r.nettoAnnuo)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </Box>
      </Sezione>

      <Sezione id="regioni" titolo={`Net pay on ${k} gross by Italian region`} sottotitolo="Only the regional surcharge changes (municipal fixed at 0.8%). Sorted from the highest net.">
        <Box>
          <table className="w-full min-w-[30rem] text-left">
            <caption className="sr-only">Net salary on {k} gross in every Italian region</caption>
            <thead>
              <tr className="border-b border-line text-xs tracking-wide text-muted uppercase">
                <th scope="col" className={th}>Region</th>
                <th scope="col" className={th}>Net over 13</th>
                <th scope="col" className={th}>Net over 14</th>
                <th scope="col" className={th}>Net per year</th>
              </tr>
            </thead>
            <tbody>
              {d.regioni.map((x) => (
                <tr key={x.id} className="border-b border-line/50 last:border-0">
                  <th scope="row" className="px-5 py-3 font-medium">{nomeRegioneEn(x.id, x.nome)}</th>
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

export function RalFondoEn({ ral }: { ral: number }) {
  return (
    <>
      <Collegamenti
        titolo="Compare with other salaries"
        link={[
          ...viciniIndicizzati(RAL_INDICIZZATE_EN, ral, 5).map((x) => ({ href: pathRalEn(x), testo: `${euroK(x)} gross`, attivo: x === ral })),
          { href: PATH_EN_INDICE_RAL, testo: 'All salaries →' },
        ]}
      />
      <ListaFaq faq={faqRalEn(datiRal(ral))} titolo={`Questions about ${euroK(ral)} gross in Italy`} />
    </>
  )
}

export function IndiceRalEn() {
  return (
    <>
      <section className="mx-auto max-w-6xl px-5 pt-6 pb-8">
        <h1 className="text-4xl md:text-6xl">{metaPaginaEn({ tipo: 'indice-ral' }).h1}</h1>
        <p className="mt-4 max-w-3xl text-lg text-muted">
          Monthly and annual take-home pay in Italy for every gross salary (RAL) from €10,000 to €200,000, with Italian {ANNO} income tax (IRPEF), INPS, surcharges, tax credits
          and the tax wedge cut. Estimate for {IPOTESI_EN}. Open a linked salary for the step-by-step calculation and the comparison across regions.
        </p>
      </section>
      <Sezione id="tabella" titolo={`Gross to net table ${ANNO}`}>
        <Box>
          <table className="w-full min-w-[34rem] text-left">
            <caption className="sr-only">Net salary in Italy for gross salaries from €10,000 to €200,000</caption>
            <thead>
              <tr className="border-b border-line text-xs tracking-wide text-muted uppercase">
                <th scope="col" className={th}>Gross (RAL)</th>
                <th scope="col" className={th}>Net over 13</th>
                <th scope="col" className={th}>Net over 14</th>
                <th scope="col" className={th}>Net per year</th>
              </tr>
            </thead>
            <tbody>
              {RAL_PAGINE.map((ral) => {
                const d = datiRal(ral)
                return (
                  <tr key={ral} className="border-b border-line/50 last:border-0">
                    <th scope="row" className="px-5 py-3 font-display font-semibold">
                      {RAL_INDICIZZATE_EN.includes(ral) ? <a href={pathRalEn(ral)} className="hover:text-lime">{formatEuro(ral)}</a> : formatEuro(ral)}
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
