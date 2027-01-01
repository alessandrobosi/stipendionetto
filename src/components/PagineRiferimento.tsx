/** Pagine pensate per essere citate: classifica del netto per regione (it, en) e metodo con le fonti. */
import type { ReactNode } from 'react'
import {
  FONTI,
  LIMITI,
  PASSI,
  PATH_CSV,
  PATH_METODO,
  RAL_CLASSIFICA,
  RAL_COLONNE,
  RAL_ESEMPIO,
  classifica,
  faqClassifica,
  faqMetodo,
  metaClassifica,
  metaMetodo,
  rispostaClassifica,
  scalini,
  sintesi,
  verificaEn,
  verificaIt,
} from '../lib/classifica'
import { formatEuro, formatNumero } from '../lib/format'
import { IPOTESI, calcola } from '../lib/pagine'
import { faqClassificaEn, metaPaginaEn, nomeRegioneEn, rispostaClassificaEn } from '../lib/pagineEn'
import { ANNO } from '../lib/stipendio'
import { Box, Chip, HeroRisposta, ListaFaq, Sezione, td, th } from './PagineSeo'

const link = 'underline underline-offset-2 hover:text-lime'
const testata = 'border-b border-line text-xs tracking-wide text-muted uppercase'
const riga = 'border-b border-line/50 last:border-0'

interface TestiClassifica {
  nome: (id: string, nome: string) => string
  posto: string
  regione: string
  nettoAnno: string
  netto13: string
  addizionale: string
  suUltima: string
  didascalia: string
}

function TabellaClassifica({ t }: { t: TestiClassifica }) {
  const righe = classifica(RAL_CLASSIFICA)
  const max = righe[0].suUltima
  return (
    <Box>
      <table className="w-full min-w-[42rem] text-left">
        <caption className="sr-only">{t.didascalia}</caption>
        <thead>
          <tr className={testata}>
            <th scope="col" className={th}>{t.posto}</th>
            <th scope="col" className={th}>{t.regione}</th>
            <th scope="col" className={th}>{t.nettoAnno}</th>
            <th scope="col" className={th}>{t.netto13}</th>
            <th scope="col" className={th}>{t.addizionale}</th>
            <th scope="col" className={th}>{t.suUltima}</th>
          </tr>
        </thead>
        <tbody>
          {righe.map((x) => (
            <tr key={x.id} className={riga}>
              <td className={`${td} font-display text-muted`}>{x.posto}</td>
              <th scope="row" className="px-5 py-3 font-medium">{t.nome(x.id, x.nome)}</th>
              <td className={`${td} font-display font-semibold`}>{formatEuro(x.annuo)}</td>
              <td className={`${td} text-paper/80`}>{formatEuro(x.mensile13)}</td>
              <td className={`${td} text-paper/80`}>{formatEuro(x.addizionale)}</td>
              <td className={td}>
                <span className="flex items-center gap-3">
                  <span className="h-2 w-24 shrink-0 rounded-sm bg-white/5" aria-hidden>
                    <span className="block h-full rounded-sm bg-lime" style={{ width: `${(x.suUltima / max) * 100}%` }} />
                  </span>
                  <span className="font-display">{x.suUltima > 0 ? `+${formatEuro(x.suUltima)}` : '0'}</span>
                </span>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </Box>
  )
}

/** Netto annuo di ogni regione per più livelli di RAL; in lime il più alto, in corallo il più basso di ogni colonna */
function TabellaRalRegioni({ nome, regione, didascalia }: { nome: TestiClassifica['nome']; regione: string; didascalia: string }) {
  const colonne = RAL_COLONNE.map((ral) => ({ ral, posti: new Map(classifica(ral).map((x) => [x.id, x])) }))
  const ordine = classifica(RAL_CLASSIFICA)
  return (
    <Box>
      <table className="w-full min-w-[52rem] text-left">
        <caption className="sr-only">{didascalia}</caption>
        <thead>
          <tr className={testata}>
            <th scope="col" className={th}>{regione}</th>
            {colonne.map((c) => (
              <th key={c.ral} scope="col" className={th}>{formatEuro(c.ral)}</th>
            ))}
          </tr>
        </thead>
        <tbody>
          {ordine.map((x) => (
            <tr key={x.id} className={riga}>
              <th scope="row" className="px-5 py-3 font-medium">{nome(x.id, x.nome)}</th>
              {colonne.map((c) => {
                const p = c.posti.get(x.id)!
                const colore = p.posto === 1 ? 'text-lime' : p.suUltima < 0.005 ? 'text-coral' : 'text-paper/80'
                return <td key={c.ral} className={`${td} font-display text-sm ${colore}`}>{formatEuro(p.annuo)}</td>
              })}
            </tr>
          ))}
        </tbody>
      </table>
    </Box>
  )
}

export function ClassificaIt() {
  const s = sintesi()
  const nome = (_id: string, n: string) => n
  return (
    <>
      <HeroRisposta
        h1={metaClassifica().h1}
        chip={
          <>
            <Chip forte valore={formatEuro(s.divario)} etichetta="all'anno tra prima e ultima" />
            <Chip valore={formatEuro(s.prima.annuo)} etichetta={`netto annuo, ${s.prima.nome}`} />
            <Chip valore={formatEuro(s.ultima.annuo)} etichetta={`netto annuo, ${s.ultima.nome}`} />
          </>
        }
        risposta={<strong className="font-semibold">{rispostaClassifica()}</strong>}
        sotto={
          <>
            Stima per un dipendente a tempo indeterminato, addizionale comunale 0,8% ovunque, nessun familiare a carico. IRPEF {ANNO}; addizionali delle tabelle 2026 del Dipartimento delle Finanze, verificate il {verificaIt} e in uso finché non escono quelle 2027.{' '}
            <a href={PATH_METODO} className={link}>Metodo e fonti</a>.
          </>
        }
      />
      <Sezione id="classifica" titolo={`La classifica con ${formatNumero(RAL_CLASSIFICA)} euro di RAL`} sottotitolo="A parità di netto le regioni condividono la posizione. L'ultima colonna è il netto in più all'anno rispetto all'ultima in classifica.">
        <TabellaClassifica
          t={{ nome, posto: 'N.', regione: 'Regione', nettoAnno: "Netto all'anno", netto13: 'Netto su 13', addizionale: 'Addizionale regionale', suUltima: "Sull'ultima", didascalia: `Classifica delle regioni per stipendio netto con ${formatNumero(RAL_CLASSIFICA)} euro di RAL, ${ANNO}` }}
        />
      </Sezione>
      <Sezione id="per-ral" titolo="Come cambia con la RAL" sottotitolo="Netto annuo per livello di RAL. In verde il più alto di ogni colonna, in rosso il più basso.">
        <TabellaRalRegioni nome={nome} regione="Regione" didascalia="Netto annuo per regione e livello di RAL" />
        <p className="mt-4 text-sm text-muted">
          <a href={PATH_CSV} download data-ev-nome="csv" className={link}>Scarica tutti i dati in CSV</a>. Puoi riprenderli in articoli e tabelle citando StipendioNetto con un link a questa pagina.
        </p>
      </Sezione>
      <Sezione id="scalini" titolo="Gli scalini: dove un aumento fa perdere soldi" sottotitolo="In queste regioni, superata una soglia si perde un'esenzione, un'aliquota ridotta o una detrazione, e l'addizionale sale di colpo.">
        <Box>
          <table className="w-full min-w-[34rem] text-left">
            <caption className="sr-only">Soglie di reddito oltre le quali l'addizionale regionale aumenta di colpo</caption>
            <thead>
              <tr className={testata}>
                <th scope="col" className={th}>Regione</th>
                <th scope="col" className={th}>Imponibile oltre</th>
                <th scope="col" className={th}>RAL circa</th>
                <th scope="col" className={th}>Addizionale in più all'anno</th>
              </tr>
            </thead>
            <tbody>
              {scalini().map((x) => (
                <tr key={x.id + x.imponibile} className={riga}>
                  <th scope="row" className="px-5 py-3 font-medium">{x.nome}</th>
                  <td className={`${td} text-paper/80`}>{formatEuro(x.imponibile)}</td>
                  <td className={`${td} text-paper/80`}>{formatEuro(Math.round(x.ral / 100) * 100)}</td>
                  <td className={`${td} font-display font-semibold text-coral`}>{formatEuro(x.perdita)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </Box>
      </Sezione>
      <ListaFaq faq={faqClassifica()} titolo="Domande sul netto per regione" />
    </>
  )
}

export function ClassificaEn() {
  const s = sintesi()
  return (
    <>
      <HeroRisposta
        h1={metaPaginaEn({ tipo: 'classifica' }).h1}
        chip={
          <>
            <Chip forte valore={formatEuro(s.divario)} etichetta="a year between first and last" />
            <Chip valore={formatEuro(s.prima.annuo)} etichetta={`net per year, ${nomeRegioneEn(s.prima.id, s.prima.nome)}`} />
            <Chip valore={formatEuro(s.ultima.annuo)} etichetta={`net per year, ${nomeRegioneEn(s.ultima.id, s.ultima.nome)}`} />
          </>
        }
        risposta={<strong className="font-semibold">{rispostaClassificaEn()}</strong>}
        sotto={
          <>
            Estimate for an employee on a permanent contract, with a 0.8% municipal surcharge everywhere and no dependents. IRPEF {ANNO}; surcharges from the 2026 tables of the Italian Department of Finance, checked on {verificaEn} and used until the 2027 ones are out.{' '}
            <a href={PATH_METODO} hrefLang="it" className={link}>Method and sources (Italian)</a>.
          </>
        }
      />
      <Sezione id="ranking" titolo={`The ranking on ${formatEuro(RAL_CLASSIFICA)} gross`} sottotitolo="Regions with the same net share the same position. The last column is the extra net per year compared with the bottom of the ranking.">
        <TabellaClassifica
          t={{ nome: nomeRegioneEn, posto: 'No.', regione: 'Region', nettoAnno: 'Net per year', netto13: 'Net over 13', addizionale: 'Regional surcharge', suUltima: 'Vs last', didascalia: `Italian regions ranked by net salary on ${formatEuro(RAL_CLASSIFICA)} gross, ${ANNO}` }}
        />
      </Sezione>
      <Sezione id="by-salary" titolo="How it changes with salary" sottotitolo="Net per year by gross salary. Green is the highest in each column, red the lowest.">
        <TabellaRalRegioni nome={nomeRegioneEn} regione="Region" didascalia="Net per year by region and gross salary" />
        <p className="mt-4 text-sm text-muted">
          <a href={PATH_CSV} download data-ev-nome="csv" className={link}>Download all the data as CSV</a> (Italian headers). You may reuse it in articles and tables, crediting StipendioNetto with a link to this page.
        </p>
      </Sezione>
      <ListaFaq faq={faqClassificaEn()} titolo="Questions about net pay by region" />
    </>
  )
}

/* ---------- Metodo ---------- */

function Elenco({ voci, ordinato }: { voci: ReactNode[]; ordinato?: boolean }) {
  const T = ordinato ? 'ol' : 'ul'
  return (
    <T className="mt-6 max-w-3xl divide-y divide-line border-y border-line">
      {voci.map((v, i) => (
        <li key={i} className="flex gap-4 py-4 leading-relaxed text-paper/80">
          {ordinato && <span className="font-display text-muted">{i + 1}</span>}
          <span>{v}</span>
        </li>
      ))}
    </T>
  )
}

export function Metodo() {
  const r = calcola(RAL_ESEMPIO)
  const esempio: [string, number][] = [
    ['RAL', r.ral],
    ['Contributi INPS', -r.contributiInps],
    ['Imponibile fiscale', r.imponibile],
    ['IRPEF lorda', r.irpefLorda],
    ['Detrazione lavoro dipendente', -r.detrazioneLavoro],
    ['Detrazione cuneo fiscale', -r.detrazioneCuneo],
    ['IRPEF netta', r.irpefNetta],
    ['Addizionale regionale (Lombardia)', r.addizionaleRegionale],
    ['Addizionale comunale (0,8%)', r.addizionaleComunale],
  ]
  return (
    <>
      <section className="mx-auto max-w-6xl px-5 pt-6 pb-12">
        <h1 className="max-w-4xl text-4xl md:text-6xl">{metaMetodo().h1}</h1>
        <p className="mt-6 max-w-3xl text-lg leading-relaxed text-paper/80">
          StipendioNetto applica le regole fiscali {ANNO} per i lavoratori dipendenti, prese da leggi, circolari INPS e dell'Agenzia delle Entrate e tabelle del Dipartimento delle Finanze. Qui trovi ogni passaggio, le fonti e i limiti del calcolo.
        </p>
        <p className="mt-4 font-display text-sm text-muted">Aliquote verificate: IRPEF 2027 il 1° gennaio 2027, tabelle regionali il {verificaIt}</p>
      </section>
      <Sezione id="passaggi" titolo="Il calcolo in cinque passaggi">
        <Elenco ordinato voci={PASSI} />
      </Sezione>
      <Sezione id="fonti" titolo={`Regole e fonti ufficiali ${ANNO}`}>
        <Box>
          <table className="w-full min-w-[44rem] text-left">
            <caption className="sr-only">Regole usate nel calcolo e fonti ufficiali</caption>
            <thead>
              <tr className={testata}>
                <th scope="col" className={th}>Voce</th>
                <th scope="col" className={th}>Regola applicata</th>
                <th scope="col" className={th}>Fonte</th>
              </tr>
            </thead>
            <tbody>
              {FONTI.map((f) => (
                <tr key={f.voce} className={`${riga} align-top`}>
                  <th scope="row" className="px-5 py-4 font-medium">{f.voce}</th>
                  <td className="px-5 py-4 text-paper/80">{f.regola}</td>
                  <td className="px-5 py-4"><a href={f.url} target="_blank" rel="noopener" className={link}>{f.fonte}</a></td>
                </tr>
              ))}
            </tbody>
          </table>
        </Box>
      </Sezione>
      <Sezione id="esempio" titolo={`Un esempio: ${formatNumero(RAL_ESEMPIO)} euro di RAL`} sottotitolo={`Calcolo ${ANNO} per un ${IPOTESI}.`}>
        <Box>
          <table className="w-full min-w-[22rem] text-left">
            <caption className="sr-only">Esempio di calcolo con {formatNumero(RAL_ESEMPIO)} euro di RAL</caption>
            <tbody>
              {esempio.map(([n, v]) => (
                <tr key={n} className="border-b border-line/50">
                  <th scope="row" className="px-5 py-3 font-normal text-paper/80">{n}</th>
                  <td className={`${td} text-right font-display`}>{v < 0 ? '− ' : ''}{formatEuro(Math.abs(v))}</td>
                </tr>
              ))}
              <tr>
                <th scope="row" className="px-5 py-4 font-semibold">Netto annuo: RAL meno INPS, IRPEF netta e addizionali</th>
                <td className={`${td} text-right font-display text-lg font-semibold text-lime`}>{formatEuro(r.nettoAnnuo)}</td>
              </tr>
            </tbody>
          </table>
        </Box>
      </Sezione>
      <Sezione id="limiti" titolo="Cosa il calcolo non considera">
        <Elenco voci={LIMITI} />
      </Sezione>
      <Sezione id="chi" titolo="Chi c'è dietro">
        <p className="mt-4 max-w-3xl leading-relaxed text-paper/80">
          StipendioNetto è un progetto indipendente di Alessandro Bosi, senza pubblicità e senza legami con enti pubblici o società di consulenza. Se trovi un errore scrivici: il contatto è nella <a href="/privacy/" className={link}>pagina privacy</a>.
        </p>
      </Sezione>
      <ListaFaq faq={faqMetodo()} titolo="Domande sul metodo" />
    </>
  )
}
