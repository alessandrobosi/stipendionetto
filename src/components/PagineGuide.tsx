/** Sezioni della pagina "stipendio netto 2027" e delle guide. Stessa struttura delle pagine per RAL: prima la risposta, poi i numeri. */
import type { ReactNode } from 'react'
import { ANNO, NOTA_DATI_2026 } from '../lib/stipendio'
import { formatEuro, formatNumero, formatPercent } from '../lib/format'
import { IPOTESI, datiRal, pathRal } from '../lib/pagine'
import { CCNL, MENSILITA_CCNL } from '../lib/ccnl'
import { useT } from '../i18n'
import {
  AUMENTI,
  CONFRONTI,
  EFFETTO_MAX_SOGLIA_INPS,
  PASSI_CUNEO,
  PATH_2027,
  PATH_GUIDE,
  RAL_AUMENTO,
  RAL_CONFRONTO,
  RAL_INIZIO_RISPARMIO,
  RAL_MENSILITA,
  RAL_RISPARMIO_PIENO,
  RAL_UNDER30,
  STATO_2027,
  aumento,
  circa,
  confronto2027,
  confrontoRal,
  faqGuida,
  frase2027,
  metaGuida,
  pathAumento,
  pathConfronto,
  pathGuida,
  risposta2027,
  rispostaAumento,
  rispostaConfronto,
  rispostaCuneo,
  rispostaMensilita,
  rispostaUnder30,
  under30,
  type PaginaGuida,
  type SlugGuida,
} from '../lib/guide'
import {
  LORDI_MENSILI,
  PERCENTUALI_PART_TIME,
  RAL_APPRENDISTATO,
  RAL_PART_TIME,
  apprendistato,
  lordoMensile,
  partTime,
  rispostaApprendistato,
  rispostaLordoMensile,
  rispostaPartTime,
} from '../lib/guideContratti'
import { RAL_INDICIZZATE } from '../lib/indicizzate'
import { Box, Chip, Collegamenti, HeroRisposta, ListaFaq, Sezione, td, th } from './PagineSeo'

const piu = (n: number) => (n < 0.5 ? '0 €' : `+${formatEuro(n)}`)

/** Su telefono celle strette e testo piccolo: tutte le colonne si vedono senza scorrere */
function Tabella({ caption, colonne, children }: { caption: string; colonne: string[]; children: ReactNode }) {
  return (
    <Box>
      <table className="w-full text-left max-md:text-xs max-md:[&_:is(td,th)]:px-1.5">
        <caption className="sr-only">{caption}</caption>
        <thead>
          <tr className="border-b border-line text-xs tracking-wide text-muted uppercase">
            {colonne.map((c) => (
              <th key={c} scope="col" className={th}>{c}</th>
            ))}
          </tr>
        </thead>
        <tbody>{children}</tbody>
      </table>
    </Box>
  )
}

const riga = 'border-b border-line/50 last:border-0'
const rigaTh = 'px-5 py-3 font-display font-semibold whitespace-nowrap'

function RalLink({ ral }: { ral: number }) {
  return RAL_INDICIZZATE.includes(ral) ? <a href={pathRal(ral)} className="hover:text-lime">{formatEuro(ral)}</a> : <>{formatEuro(ral)}</>
}

function Testo({ children }: { children: ReactNode }) {
  return <div className="mt-4 max-w-3xl space-y-4 leading-relaxed text-paper/80 [&_a]:text-lime [&_a]:underline [&_a]:underline-offset-4">{children}</div>
}

/* ---------- 2027 ---------- */

const FONTI: { href: string; testo: string }[] = [
  { href: 'https://www.dottrinalavoro.it/wp-content/uploads/2026/12/242-2026_Legge_Bilancio_2027.pdf', testo: 'Legge 30 dicembre 2026, n. 242, testo della Gazzetta Ufficiale (IRPEF: art. 1 comma 29)' },
  { href: 'https://documenti.camera.it/leg19/dossier/pdf/ID0016i.pdf', testo: 'Parlamento, dossier sulla legge di bilancio 2027 (A.S. 2132)' },
  { href: 'https://documenti.camera.it/leg19/dossier/pdf/ID0016e.pdf', testo: 'Camera, sintesi del testo approvato (A.C. 3174-bis-A/R)' },
]

function Fonti() {
  return (
    <Sezione id="fonti" titolo="Fonti">
      <ul className="mt-4 space-y-2">
        {FONTI.map((f) => (
          <li key={f.href}>
            <a href={f.href} target="_blank" rel="noopener" className="text-lime underline underline-offset-4">{f.testo}</a>
          </li>
        ))}
      </ul>
    </Sezione>
  )
}

function Hero2027() {
  const c60 = confronto2027(60_000)
  return (
    <HeroRisposta
      h1={metaGuida({ tipo: 'anno-2027' }).h1}
      chip={
        <>
          <Chip forte valore="55.000 €" etichetta="nuovo limite dello scaglione al 33%" />
          <Chip valore="500 €" etichetta="risparmio massimo all'anno" />
          <Chip valore={piu(c60.differenza)} etichetta="all'anno con 60.000 € di RAL" />
        </>
      }
      risposta={<strong className="font-semibold">{risposta2027()}</strong>}
      sotto={STATO_2027}
    />
  )
}

function Corpo2027() {
  const voci: [string, string, string][] = [
    ['IRPEF, primo scaglione', '23% fino a 28.000 €', '23% fino a 28.000 €'],
    ['IRPEF, secondo scaglione', '33% fino a 50.000 €', '33% fino a 55.000 €'],
    ['IRPEF, terzo scaglione', '43% oltre 50.000 €', '43% oltre 55.000 €'],
    ['Detrazioni lavoro dipendente', 'fino a 1.955 €', 'invariate'],
    ['Cuneo fiscale', 'somma esente fino a 20.000 €, detrazione fino a 40.000 €', 'invariato'],
    ['Contributi INPS', '9,19%, più 1% oltre 56.224 €', '9,19%; nuova soglia non ancora pubblicata'],
    ['Addizionali regionali', 'tabelle 2026', 'le Regioni decidono entro il 15 febbraio 2027'],
  ]
  return (
    <>
      <Sezione id="confronto" titolo="Netto 2026 e 2027 a confronto" sottotitolo={`Netto al mese su 13 mensilità. Stima per un ${IPOTESI}.`}>
        <Tabella caption="Stipendio netto 2026 e 2027 per RAL" colonne={['RAL', 'Netto 2026', 'Netto 2027', "In più all'anno"]}>
          {RAL_CONFRONTO.map((ral) => {
            const c = confronto2027(ral)
            const cambia = c.differenza >= 0.5
            return (
              <tr key={ral} className={riga}>
                <th scope="row" className={rigaTh}><RalLink ral={ral} /></th>
                <td className={`${td} text-paper/80`}>{formatEuro(c.r26.nettoMensile)}</td>
                <td className={`${td} font-display font-semibold`}>{formatEuro(c.r27.nettoMensile)}</td>
                <td className={`${td} font-display ${cambia ? 'font-semibold text-lime' : 'text-muted'}`}>{piu(c.differenza)}</td>
              </tr>
            )
          })}
        </Tabella>
        <Testo>
          <p>
            Lo scaglione si applica all'imponibile, cioè alla RAL meno i contributi INPS. Per questo il vantaggio parte da circa {circa(RAL_INIZIO_RISPARMIO)} di RAL e non da 50.000, cresce di circa 10 euro ogni 100 di imponibile e si ferma a 500 euro da circa {circa(RAL_RISPARMIO_PIENO)} in su.
          </p>
        </Testo>
      </Sezione>

      <Sezione id="regole" titolo="Cosa cambia e cosa no">
        <Tabella caption="Regole fiscali 2026 e 2027 per i dipendenti" colonne={['Voce', '2026', '2027']}>
          {voci.map(([nome, a, b]) => (
            <tr key={nome} className={riga}>
              <th scope="row" className="px-5 py-3 font-medium">{nome}</th>
              <td className="px-5 py-3 text-paper/80">{a}</td>
              <td className="px-5 py-3">{b}</td>
            </tr>
          ))}
        </Tabella>
        <Testo>
          <p>
            Il nuovo limite di 55.000 euro vale per il solo 2027: senza un'altra legge, nel 2028 si torna a 50.000. Dove i dati 2027 mancano usiamo quelli 2026. Per la soglia INPS la differenza è piccola: se crescesse del 3,2% come le pensioni, chi la supera verserebbe al massimo circa {formatEuro(EFFETTO_MAX_SOGLIA_INPS)} in meno all'anno.
          </p>
        </Testo>
      </Sezione>

      <Sezione id="altre-novita" titolo="Altre novità in busta paga">
        <Testo>
          <p>
            <strong className="text-paper">Under 30 al primo contratto stabile.</strong> IRPEF sul 70% dello stipendio, entro 40.000 euro, per chi è assunto nel 2026 o nel 2027 nel settore privato. <a href={pathGuida('irpef-under-30-2027')}>Requisiti e risparmio per RAL</a>.
          </p>
          <p>
            <strong className="text-paper">Aumenti da rinnovo del contratto collettivo.</strong> Imposta del 5% al posto dell'IRPEF ordinaria per i rinnovi firmati tra il 2024 e il 2027, nel settore privato e con reddito da lavoro 2026 fino a 33.000 euro.
          </p>
          <p>
            <strong className="text-paper">Notturni, festivi e turni.</strong> Imposta del 15% su un massimo di 1.500 euro, con reddito 2026 fino a 40.000 euro.
          </p>
          <p>
            <strong className="text-paper">Fringe benefit.</strong> Esenti fino a 1.000 euro, che diventano 2.000 per chi ha figli a carico o meno di 31 anni.
          </p>
          <p>Queste agevolazioni dipendono dal tuo caso e non sono incluse nel calcolatore.</p>
        </Testo>
      </Sezione>
    </>
  )
}

/** Riquadro nelle pagine per singola RAL */
export function Ral2027({ ral }: { ral: number }) {
  return (
    <Sezione id="anno-2027" titolo={`Cosa cambia dal 2026 con ${formatNumero(ral)} euro di RAL`}>
      <Testo>
        <p>{frase2027(ral)}</p>
        <p>
          {STATO_2027} <a href={PATH_2027}>Tutte le novità dello stipendio netto 2027</a>.
        </p>
      </Testo>
    </Sezione>
  )
}

/* ---------- Aumenti ---------- */

function HeroAumento({ importo }: { importo: number }) {
  const chip = [30_000, 35_000, 50_000].map((ral) => aumento(ral, importo))
  return (
    <HeroRisposta
      h1={metaGuida({ tipo: 'aumento', importo }).h1}
      chip={chip.map((r, i) => (
        <Chip key={r.da} forte={i === 0} valore={`+${formatEuro(r.nettoMese13)}`} etichetta={`netti al mese, da ${formatNumero(r.da)} € di RAL`} />
      ))}
      risposta={<strong className="font-semibold">{rispostaAumento(importo)}</strong>}
      sotto={`Stima per un ${IPOTESI}. Regole fiscali ${ANNO}. ${NOTA_DATI_2026}`}
    />
  )
}

function CorpoAumento({ importo }: { importo: number }) {
  const k = formatNumero(importo)
  const cambia = RAL_AUMENTO.map((ral) => ({ a: aumento(ral, importo, 2026), b: aumento(ral, importo, 2027) })).filter(({ a, b }) => b.nettoAnno - a.nettoAnno >= 0.5)
  return (
    <>
      <Sezione id="tabella" titolo={`${k} euro lordi in più, per RAL di partenza`} sottotitolo="Quanto netto si aggiunge al tuo stipendio attuale.">
        <Tabella caption={`Netto di un aumento di ${k} euro lordi per RAL`} colonne={['RAL oggi', 'Al mese su 13', 'Al mese su 14', "All'anno", 'Ti resta']}>
          {RAL_AUMENTO.map((ral) => {
            const r = aumento(ral, importo)
            return (
              <tr key={ral} className={riga}>
                <th scope="row" className={rigaTh}><RalLink ral={ral} /></th>
                <td className={`${td} font-display font-semibold text-lime`}>+{formatEuro(r.nettoMese13)}</td>
                <td className={`${td} text-paper/80`}>+{formatEuro(r.nettoMese14)}</td>
                <td className={`${td} text-paper/80`}>+{formatEuro(r.nettoAnno)}</td>
                <td className={`${td} text-muted`}>{formatPercent(r.resta)}</td>
              </tr>
            )
          })}
        </Tabella>
        <Testo>
          <p>
            La quota che resta è più bassa tra 35.000 e 44.000 euro di RAL, dove calano insieme due detrazioni: <a href={pathGuida('aumento-da-35000-a-40000-euro-netto')}>qui spieghiamo perché</a>.
          </p>
          {cambia.length > 0 && (
            <p>
              Rispetto alle regole 2026 cambia qualcosa solo per le RAL più alte:{' '}
              {cambia.map(({ a, b }, i) => (
                <span key={a.da}>
                  {i > 0 && '; '}partendo da {formatNumero(a.da)} euro l'aumento vale {formatEuro(b.nettoAnno)} netti all'anno invece di {formatEuro(a.nettoAnno)}
                </span>
              ))}
              . <a href={PATH_2027}>Vedi le novità 2027</a>.
            </p>
          )}
        </Testo>
      </Sezione>
      <Sezione id="tuo-caso" titolo="Come calcolare il tuo aumento">
        <Testo>
          <p>
            Calcola il netto con la tua RAL di oggi, poi con la RAL più {k} euro, e fai la differenza. Nel calcolatore qui sotto puoi impostare regione, mensilità e familiari a carico: parte da 30.000 euro più l'aumento.
          </p>
        </Testo>
      </Sezione>
    </>
  )
}

/* ---------- Confronti tra due RAL ---------- */

function PaginaConfronto({ a, b }: { a: number; b: number }) {
  const c = confrontoRal(a, b)
  const annuo2026 = aumento(a, b - a, 2026).nettoAnno
  const addizionali = (r: typeof c.a) => r.addizionaleRegionale + r.addizionaleComunale
  const bonus = (r: typeof c.a) => r.trattamentoIntegrativo + r.bonusCuneo
  const voci: [string, number, number, boolean?][] = [
    ['RAL', c.a.ral, c.b.ral],
    ['Contributi INPS', c.a.contributiInps, c.b.contributiInps],
    ['IRPEF netta', c.a.irpefNetta, c.b.irpefNetta],
    ['Addizionali', addizionali(c.a), addizionali(c.b)],
    ['Bonus in busta paga', bonus(c.a), bonus(c.b)],
    ["Netto all'anno", c.a.nettoAnnuo, c.b.nettoAnnuo, true],
    ['Al mese su 13', c.a.nettoAnnuo / 13, c.b.nettoAnnuo / 13, true],
    ['Al mese su 14', c.a.nettoAnnuo / 14, c.b.nettoAnnuo / 14, true],
  ]
  const segno = (n: number) => (Math.abs(n) < 0.5 ? '0 €' : `${n > 0 ? '+' : '−'}${formatEuro(Math.abs(n))}`)
  return (
    <>
      <HeroRisposta
        h1={metaGuida({ tipo: 'confronto', a, b }).h1}
        chip={
          <>
            <Chip forte valore={`+${formatEuro(c.mese13)}`} etichetta="netti al mese su 13 mensilità" />
            <Chip valore={`+${formatEuro(c.annuo)}`} etichetta="netti all'anno" />
            <Chip valore={formatPercent(c.resta)} etichetta="della differenza lorda resta a te" />
          </>
        }
        risposta={<strong className="font-semibold">{rispostaConfronto(a, b)}</strong>}
        sotto={`Stima per un ${IPOTESI}. Regole fiscali ${ANNO}. ${NOTA_DATI_2026}`}
      />
      <Sezione id="voci" titolo="Voce per voce">
        <Tabella caption={`Confronto tra RAL di ${formatNumero(a)} e ${formatNumero(b)} euro`} colonne={['Voce', formatEuro(a), formatEuro(b), 'Differenza']}>
          {voci
            .filter(([, x, y]) => x > 0.5 || y > 0.5)
            .map(([nome, x, y, netto]) => (
              <tr key={nome} className={riga}>
                <th scope="row" className="px-5 py-3 font-medium">{nome}</th>
                <td className={`${td} text-paper/80`}>{formatEuro(x)}</td>
                <td className={`${td} text-paper/80`}>{formatEuro(y)}</td>
                <td className={`${td} font-display ${netto ? 'font-semibold text-lime' : ''}`}>{segno(y - x)}</td>
              </tr>
            ))}
        </Tabella>
        <Testo>
          <p>
            Calcolo completo per <a href={pathRal(a)}>{formatNumero(a)} euro</a> e per <a href={pathRal(b)}>{formatNumero(b)} euro</a> di RAL.
          </p>
          {c.annuo - annuo2026 >= 0.5 && (
            <p>
              Con le regole 2026 la differenza era di {formatEuro(annuo2026)} netti all'anno: dal 2027 è più alta perché l'aliquota del 33% arriva fino a 55.000 euro di imponibile. <a href={PATH_2027}>Vedi le novità 2027</a>.
            </p>
          )}
        </Testo>
      </Sezione>
      <Sezione id="regioni" titolo="La differenza regione per regione" sottotitolo="Netto al mese su 13 mensilità, addizionale comunale fissa allo 0,8%.">
        <Tabella caption="Differenza di netto per regione" colonne={['Regione', formatEuro(a), formatEuro(b), "In più all'anno"]}>
          {c.regioni.map((r) => (
            <tr key={r.id} className={riga}>
              <th scope="row" className="px-5 py-3 font-medium">{r.nome}</th>
              <td className={`${td} text-paper/80`}>{formatEuro(r.a)}</td>
              <td className={`${td} text-paper/80`}>{formatEuro(r.b)}</td>
              <td className={`${td} font-display font-semibold text-lime`}>+{formatEuro(r.annuo)}</td>
            </tr>
          ))}
        </Tabella>
      </Sezione>
    </>
  )
}

/* ---------- Guide singole ---------- */

function CorpoCuneo() {
  return (
    <Sezione id="tabella" titolo="Quanto resta di ogni 1.000 euro in più" sottotitolo={`Netto annuo in più per ogni 1.000 euro lordi, da 30.000 a 50.000 euro di RAL. Regole ${ANNO}, ${IPOTESI}.`}>
      <Tabella caption="Netto di 1.000 euro lordi in più per RAL" colonne={['Da', 'A', 'Netto in più', 'Se ne va in tasse e contributi']}>
        {PASSI_CUNEO.map((r) => (
          <tr key={r.da} className={`${riga} ${r.da >= 35_000 && r.a <= 40_000 ? 'bg-lime/10' : ''}`}>
            <th scope="row" className={rigaTh}><RalLink ral={r.da} /></th>
            <td className={`${td} text-paper/80`}>{formatEuro(r.a)}</td>
            <td className={`${td} font-display font-semibold text-lime`}>+{formatEuro(r.nettoAnno)}</td>
            <td className={`${td} font-display text-coral`}>{formatPercent(100 - r.resta)}</td>
          </tr>
        ))}
      </Tabella>
      <Testo>
        <p>
          La detrazione del cuneo fiscale vale 1.000 euro fino a 32.000 euro di imponibile, poi scende fino ad azzerarsi a 40.000. Nella stessa fascia cala anche la detrazione per lavoro dipendente, che finisce a 50.000 euro. In più, superati 35.000 euro di imponibile si perdono 65 euro di detrazione in un colpo solo: è lo scalino che si vede nella riga con il netto più basso.
        </p>
        <p>Rispetto al 2026 questa fascia non cambia: il nuovo scaglione riguarda solo gli imponibili sopra i 50.000 euro.</p>
      </Testo>
    </Sezione>
  )
}

function CorpoMensilita() {
  const nomi = useT().form.ccnlOpzioni
  const con = (m: number) => CCNL.filter((c) => MENSILITA_CCNL[c] === m).map((c) => nomi[c])
  return (
    <>
      <Sezione id="tabella" titolo="Netto al mese su 12, 13 e 14 mensilità" sottotitolo={`Media mensile. Regole ${ANNO}, ${IPOTESI}.`}>
        <Tabella caption="Netto mensile per RAL su 12, 13 e 14 mensilità" colonne={['RAL', 'Su 12', 'Su 13', 'Su 14', "Netto all'anno"]}>
          {RAL_MENSILITA.map((ral) => {
            const d = datiRal(ral)
            return (
              <tr key={ral} className={riga}>
                <th scope="row" className={rigaTh}><RalLink ral={ral} /></th>
                <td className={`${td} text-paper/80`}>{formatEuro(d.mensile12)}</td>
                <td className={`${td} font-display font-semibold text-lime`}>{formatEuro(d.mensile13)}</td>
                <td className={`${td} font-display font-semibold`}>{formatEuro(d.mensile14)}</td>
                <td className={`${td} text-paper/80`}>{formatEuro(d.r13.nettoAnnuo)}</td>
              </tr>
            )
          })}
        </Tabella>
      </Sezione>
      <Sezione id="ccnl" titolo="Quante mensilità prevede il tuo contratto">
        <Testo>
          <p><strong className="text-paper">14 mensilità:</strong> {con(14).join('; ')}.</p>
          <p><strong className="text-paper">13 mensilità:</strong> {con(13).join('; ')}.</p>
          <p>Aziende e contratti aziendali possono prevedere di più: fa fede la tua lettera di assunzione.</p>
        </Testo>
      </Sezione>
    </>
  )
}

function CorpoUnder30() {
  return (
    <>
      <Sezione id="risparmio" titolo="Quanto si risparmia per RAL" sottotitolo="Stima dell'IRPEF in meno nel 2027, con contratto attivo tutto l'anno.">
        <Tabella caption="Risparmio IRPEF under 30 per RAL nel 2027" colonne={['RAL', 'IRPEF in meno', 'Al mese su 13']}>
          {RAL_UNDER30.map((ral) => {
            const r = under30(ral)
            return (
              <tr key={ral} className={riga}>
                <th scope="row" className={rigaTh}><RalLink ral={ral} /></th>
                <td className={`${td} font-display font-semibold text-lime`}>{formatEuro(r.risparmio)}</td>
                <td className={`${td} text-paper/80`}>{formatEuro(r.risparmio / 13)}</td>
              </tr>
            )
          })}
        </Tabella>
        <Testo>
          <p>
            È una stima prudente: calcola le detrazioni sul reddito intero e non conta eventuali risparmi sulle addizionali. Il valore esatto dipenderà dalle istruzioni dell'Agenzia delle Entrate.
          </p>
          <p>Lo sconto non è incluso nel calcolatore qui sotto, che mostra il netto ordinario: aggiungi la cifra della tabella.</p>
        </Testo>
      </Sezione>
      <Sezione id="requisiti" titolo="I requisiti">
        <Testo>
          <ul className="list-disc space-y-2 pl-5">
            <li>Contratto a tempo indeterminato, il primo della tua vita, firmato nel 2026 o nel 2027.</li>
            <li>Meno di 30 anni al momento dell'assunzione.</li>
            <li>Datore di lavoro privato.</li>
            <li>Sconto sui redditi percepiti nel 2027, entro 40.000 euro.</li>
          </ul>
          <p>{STATO_2027}</p>
        </Testo>
      </Sezione>
    </>
  )
}

/* ---------- Lordo mensile, apprendistato, part time ---------- */

function PaginaLordoMensile() {
  return (
    <>
      <HeroRisposta
        h1={metaGuida({ tipo: 'guida', slug: 'da-lordo-a-netto-mensile' }).h1}
        chip={[1_600, 2_000, 2_500].map((x, i) => (
          <Chip key={x} forte={i === 0} valore={formatEuro(lordoMensile(x).netto13)} etichetta={`netti con ${formatNumero(x)} € lordi al mese`} />
        ))}
        risposta={<strong className="font-semibold">{rispostaLordoMensile()}</strong>}
        sotto={`Netto medio mensile per un ${IPOTESI}. Regole fiscali ${ANNO}. ${NOTA_DATI_2026}`}
      />
      <Sezione id="tabella" titolo="Dal lordo in busta paga al netto" sottotitolo="Cerca il tuo lordo mensile (la paga base più le voci fisse) e leggi la colonna con le tue mensilità.">
        <Tabella caption="Stipendio netto per lordo mensile, su 13 e 14 mensilità" colonne={['Lordo al mese', 'Netto su 13', 'RAL su 13', 'Netto su 14', 'RAL su 14']}>
          {LORDI_MENSILI.map((x) => {
            const r = lordoMensile(x)
            return (
              <tr key={x} id={`lordo-${x}`} className={riga}>
                <th scope="row" className={rigaTh}>{formatEuro(x)}</th>
                <td className={`${td} font-display font-semibold text-lime`}>{formatEuro(r.netto13)}</td>
                <td className={`${td} text-paper/80`}>{formatEuro(r.ral13)}</td>
                <td className={`${td} font-display font-semibold`}>{formatEuro(r.netto14)}</td>
                <td className={`${td} text-paper/80`}>{formatEuro(r.ral14)}</td>
              </tr>
            )
          })}
        </Tabella>
        <Testo>
          <p>
            Il netto non cresce sempre allo stesso ritmo. Tra 1.250 e 1.300 euro lordi su 13 mensilità sale di soli {formatEuro(lordoMensile(1_300).netto13 - lordoMensile(1_250).netto13)}, perché superati 15.000 euro di imponibile non spetta più il trattamento integrativo. Rallenta di nuovo tra 2.700 e 3.400 euro, dove si riduce la detrazione del cuneo fiscale.
          </p>
          <p>
            Hai solo la RAL? Dividila per il numero di mensilità per avere il lordo mensile: 26.000 euro su 13 sono 2.000 euro al mese, su 14 sono {formatEuro(26_000 / 14)}. Oppure guarda la <a href="/stipendio-netto/">tabella per RAL</a>.
          </p>
        </Testo>
      </Sezione>
      <Sezione id="busta-paga" titolo="Quale lordo guardare nella busta paga">
        <Testo>
          <p>
            In alto trovi gli elementi della retribuzione: paga base, contingenza, scatti di anzianità, superminimo. La loro somma è il lordo mensile fisso, quello da usare qui. Il totale delle competenze può essere più alto, perché comprende straordinari, indennità e rimborsi di quel mese.
          </p>
          <p>
            Se sei in <a href={pathGuida('stipendio-netto-apprendistato')}>apprendistato</a> il netto è un po' più alto. Se hai un <a href={pathGuida('stipendio-netto-part-time')}>part time</a>, usa il lordo già ridotto che leggi in busta.
          </p>
        </Testo>
      </Sezione>
    </>
  )
}

function PaginaApprendistato() {
  const r = apprendistato(20_000)
  return (
    <>
      <HeroRisposta
        h1={metaGuida({ tipo: 'guida', slug: 'stipendio-netto-apprendistato' }).h1}
        chip={
          <>
            <Chip forte valore={formatEuro(r.app.nettoMensile)} etichetta="netti al mese con 20.000 € di RAL" />
            <Chip valore="5,84%" etichetta="contributi INPS dell'apprendista" />
            <Chip valore={`+${formatEuro(r.inAnno)}`} etichetta="all'anno rispetto al 9,19%" />
          </>
        }
        risposta={<strong className="font-semibold">{rispostaApprendistato()}</strong>}
        sotto={`Stima con residenza in Lombardia, addizionale comunale 0,8%, nessun familiare a carico. Regole fiscali ${ANNO}. ${NOTA_DATI_2026}`}
      />
      <Sezione id="tabella" titolo="Netto dell'apprendista per RAL" sottotitolo="Netto al mese su 13 mensilità, a confronto con un contratto ordinario a parità di lordo.">
        <Tabella caption="Stipendio netto in apprendistato per RAL" colonne={['RAL', 'Apprendista', 'Su 14', 'Contratto ordinario', "In più all'anno"]}>
          {RAL_APPRENDISTATO.map((ral) => {
            const x = apprendistato(ral)
            return (
              <tr key={ral} className={riga}>
                <th scope="row" className={rigaTh}><RalLink ral={ral} /></th>
                <td className={`${td} font-display font-semibold text-lime`}>{formatEuro(x.app.nettoMensile)}</td>
                <td className={`${td} text-paper/80`}>{formatEuro(x.app.nettoAnnuo / 14)}</td>
                <td className={`${td} text-paper/80`}>{formatEuro(x.ordinario.nettoMensile)}</td>
                <td className={`${td} font-display`}>{x.inAnno < 0 ? '−' : '+'}{formatEuro(Math.abs(x.inAnno))}</td>
              </tr>
            )
          })}
        </Tabella>
        <Testo>
          <p>
            Attorno a 16.000 euro di RAL il vantaggio si riduce: versando meno contributi l'apprendista supera prima i 15.000 euro di imponibile e perde il trattamento integrativo. È una stima annuale: conta il reddito dell'intero anno, compresi altri lavori.
          </p>
          <p>
            Hai meno di 30 anni e ti assumono stabilmente? Nel 2027 può spettarti lo <a href={pathGuida('irpef-under-30-2027')}>sconto IRPEF under 30</a>: controlla i requisiti.
          </p>
        </Testo>
      </Sezione>
      <Sezione id="come" titolo="Come fare il calcolo sul tuo stipendio">
        <Testo>
          <p>
            Nel calcolatore qui sotto l'opzione apprendistato è già attiva. Inserisci la RAL della lettera di assunzione, oppure moltiplica il lordo mensile per 13 o 14. Se la paga cresce ogni anno, come prevedono molti contratti collettivi, rifai il calcolo a ogni scatto.
          </p>
        </Testo>
      </Sezione>
    </>
  )
}

function PaginaPartTime() {
  const r = partTime(28_000, 50)
  const r75 = partTime(28_000, 75)
  return (
    <>
      <HeroRisposta
        h1={metaGuida({ tipo: 'guida', slug: 'stipendio-netto-part-time' }).h1}
        chip={
          <>
            <Chip forte valore={formatEuro(r.ridotto.nettoMensile)} etichetta="al mese al 50%, da 28.000 € di RAL piena" />
            <Chip valore={formatEuro(r75.ridotto.nettoMensile)} etichetta="al mese al 75%" />
            <Chip valore={formatEuro(r.pieno.nettoMensile)} etichetta="al mese a tempo pieno" />
          </>
        }
        risposta={<strong className="font-semibold">{rispostaPartTime()}</strong>}
        sotto={`Contratto attivo tutto l'anno, nessun altro reddito. Stima per un ${IPOTESI}. Regole fiscali ${ANNO}. ${NOTA_DATI_2026}`}
      />
      <Sezione id="tabella" titolo="Netto al mese per percentuale di part time" sottotitolo="La prima colonna è la RAL che avresti a tempo pieno. Netto su 13 mensilità; le ore sono riferite a una settimana di 40.">
        <Tabella caption="Stipendio netto part time per RAL a tempo pieno e percentuale" colonne={['RAL piena', 'Tempo pieno', ...PERCENTUALI_PART_TIME.map((p) => `${p}% (${(40 * p) / 100}h)`)]}>
          {RAL_PART_TIME.map((ral) => (
            <tr key={ral} className={riga}>
              <th scope="row" className={rigaTh}><RalLink ral={ral} /></th>
              <td className={`${td} text-paper/80`}>{formatEuro(datiRal(ral).mensile13)}</td>
              {PERCENTUALI_PART_TIME.map((p) => (
                <td key={p} className={`${td} font-display font-semibold`}>{formatEuro(partTime(ral, p).ridotto.nettoMensile)}</td>
              ))}
            </tr>
          ))}
        </Tabella>
      </Sezione>
      <Sezione id="due-lavori" titolo="Se hai due part time">
        <Testo>
          <p>
            Le tasse si calcolano sulla somma dei redditi, ma ogni datore di lavoro vede solo il proprio. Se entrambi applicano detrazioni e bonus pieni, il conto arriva con la dichiarazione dei redditi. Per stimare il netto vero inserisci nel calcolatore la somma delle due RAL, poi chiedi a uno dei due datori di non applicare detrazioni e trattamento integrativo.
          </p>
        </Testo>
      </Sezione>
    </>
  )
}

const TITOLI_GUIDE: Record<SlugGuida, { titolo: string; testo: string }> = {
  'da-lordo-a-netto-mensile': { titolo: 'Da lordo a netto mensile', testo: 'La tabella per chi conosce il lordo in busta paga, da 1.000 a 5.000 euro.' },
  'stipendio-netto-apprendistato': { titolo: 'Stipendio netto in apprendistato', testo: 'Quanto resta con i contributi ridotti al 5,84%, per ogni RAL.' },
  'stipendio-netto-part-time': { titolo: 'Stipendio netto part time', testo: 'Il netto con 20, 24, 30 o 32 ore, e perché cala meno delle ore.' },
  'aumento-da-35000-a-40000-euro-netto': { titolo: 'Da 35.000 a 40.000 euro di RAL', testo: 'La fascia in cui un aumento rende meno, spiegata ogni 1.000 euro.' },
  '13-o-14-mensilita': { titolo: '13 o 14 mensilità', testo: 'Stesso netto annuo, buste paga diverse: tabella e contratti collettivi.' },
  'irpef-under-30-2027': { titolo: 'IRPEF under 30 nel 2027', testo: 'Chi paga le tasse solo sul 70% dello stipendio e quanto risparmia.' },
}

function IndiceGuide() {
  const voci = [
    { href: PATH_2027, titolo: 'Stipendio netto 2027', testo: 'Nuovi scaglioni IRPEF e confronto con il 2026 per ogni RAL.' },
    ...(Object.keys(TITOLI_GUIDE) as SlugGuida[]).map((s) => ({ href: pathGuida(s), ...TITOLI_GUIDE[s] })),
  ]
  return (
    <>
      <section className="mx-auto max-w-6xl px-5 pt-6 pb-8">
        <h1 className="text-4xl md:text-6xl">{metaGuida({ tipo: 'guide' }).h1}</h1>
        <p className="mt-4 max-w-3xl text-lg text-muted">Risposte brevi a domande precise, con le cifre calcolate dallo stesso motore del calcolatore.</p>
        <ul className="mt-8 max-w-3xl divide-y divide-line border-y border-line">
          {voci.map((v) => (
            <li key={v.href}>
              <a href={v.href} className="group block py-5">
                <span className="text-lg font-semibold group-hover:text-lime">{v.titolo}</span>
                <span className="mt-1 block text-muted">{v.testo}</span>
              </a>
            </li>
          ))}
        </ul>
      </section>
      <Sezione id="confronti" titolo="Due RAL a confronto" sottotitolo={`Netto al mese su 13 mensilità. Regole ${ANNO}.`}>
        <Tabella caption="Differenza di netto tra due RAL" colonne={['RAL', 'Netto', 'Differenza al mese', "All'anno"]}>
          {CONFRONTI.map(([a, b]) => {
            const c = confrontoRal(a, b)
            return (
              <tr key={`${a}-${b}`} className={riga}>
                <th scope="row" className="px-5 py-3 font-semibold"><a href={pathConfronto(a, b)} className="text-lime underline underline-offset-4">{formatNumero(a)} o {formatNumero(b)} €</a></th>
                <td className={`${td} text-paper/80`}>{formatEuro(c.a.nettoMensile)} / {formatEuro(c.b.nettoMensile)}</td>
                <td className={`${td} font-display font-semibold`}>+{formatEuro(c.mese13)}</td>
                <td className={`${td} text-paper/80`}>+{formatEuro(c.annuo)}</td>
              </tr>
            )
          })}
        </Tabella>
      </Sezione>
      <Sezione id="aumenti" titolo="Quanto netto resta di un aumento" sottotitolo={`Netto in più al mese su 13 mensilità, per tre RAL di partenza. Regole ${ANNO}.`}>
        <Tabella caption="Netto mensile in più per importo dell'aumento" colonne={['Aumento lordo', 'Da 25.000 €', 'Da 30.000 €', 'Da 40.000 €']}>
          {AUMENTI.map((x) => (
            <tr key={x} className={riga}>
              <th scope="row" className={rigaTh}><a href={pathAumento(x)} className="text-lime underline underline-offset-4">+{formatEuro(x)}</a></th>
              {[25_000, 30_000, 40_000].map((ral) => (
                <td key={ral} className={`${td} font-display`}>+{formatEuro(aumento(ral, x).nettoMese13)}</td>
              ))}
            </tr>
          ))}
        </Tabella>
      </Sezione>
    </>
  )
}

/* ---------- Composizione ---------- */

/** Parte sopra il calcolatore */
export function GuidaSopra({ pagina }: { pagina: PaginaGuida }) {
  switch (pagina.tipo) {
    case 'anno-2027':
      return <><Hero2027 /><Corpo2027 /></>
    case 'guide':
      return <IndiceGuide />
    case 'aumento':
      return <><HeroAumento importo={pagina.importo} /><CorpoAumento importo={pagina.importo} /></>
    case 'confronto':
      return <PaginaConfronto a={pagina.a} b={pagina.b} />
    case 'guida': {
      if (pagina.slug === 'da-lordo-a-netto-mensile') return <PaginaLordoMensile />
      if (pagina.slug === 'stipendio-netto-apprendistato') return <PaginaApprendistato />
      if (pagina.slug === 'stipendio-netto-part-time') return <PaginaPartTime />
      if (pagina.slug === '13-o-14-mensilita') {
        const n = datiRal(30_000)
        return (
          <>
            <HeroRisposta
              h1={metaGuida(pagina).h1}
              chip={
                <>
                  <Chip forte valore={formatEuro(n.mensile13)} etichetta="al mese su 13, con 30.000 € di RAL" />
                  <Chip valore={formatEuro(n.mensile14)} etichetta="al mese su 14" />
                  <Chip valore={formatEuro(n.r13.nettoAnnuo)} etichetta="all'anno in entrambi i casi" />
                </>
              }
              risposta={<strong className="font-semibold">{rispostaMensilita()}</strong>}
              sotto={`Stima per un ${IPOTESI}. Regole fiscali ${ANNO}. ${NOTA_DATI_2026}`}
            />
            <CorpoMensilita />
          </>
        )
      }
      const under = pagina.slug === 'irpef-under-30-2027'
      const r = aumento(35_000, 5_000)
      const u = under30(28_000)
      return (
        <>
          <HeroRisposta
            h1={metaGuida(pagina).h1}
            chip={
              under ? (
                <>
                  <Chip forte valore="70%" etichetta="dello stipendio tassato" />
                  <Chip valore={formatEuro(u.risparmio)} etichetta="IRPEF in meno con 28.000 € di RAL" />
                </>
              ) : (
                <>
                  <Chip forte valore={`+${formatEuro(r.nettoMese13)}`} etichetta="netti al mese su 13 mensilità" />
                  <Chip valore={`+${formatEuro(r.nettoAnno)}`} etichetta="netti all'anno" />
                  <Chip valore={formatPercent(r.resta)} etichetta="dell'aumento resta a te" />
                </>
              )
            }
            risposta={<strong className="font-semibold">{under ? rispostaUnder30() : rispostaCuneo()}</strong>}
            sotto={under ? STATO_2027 : `Stima per un ${IPOTESI}. Regole fiscali ${ANNO}. ${NOTA_DATI_2026}`}
          />
          {under ? <CorpoUnder30 /> : <CorpoCuneo />}
        </>
      )
    }
  }
}

/** Parte sotto il calcolatore: FAQ, fonti e altre guide */
export function GuidaSotto({ pagina }: { pagina: PaginaGuida }) {
  const faq = faqGuida(pagina)
  const con2027 = pagina.tipo === 'anno-2027' || (pagina.tipo === 'guida' && pagina.slug === 'irpef-under-30-2027')
  return (
    <>
      {pagina.tipo !== 'guide' && (
        <Collegamenti
          titolo="Altre guide"
          link={[
            ...(pagina.tipo === 'anno-2027' ? [] : [{ href: PATH_2027, testo: 'Stipendio netto 2027' }]),
            ...(pagina.tipo === 'confronto'
              ? CONFRONTI.map(([a, b]) => ({ href: pathConfronto(a, b), testo: `${formatNumero(a)} o ${formatNumero(b)} €`, attivo: pagina.a === a && pagina.b === b }))
              : AUMENTI.map((x) => ({ href: pathAumento(x), testo: `Aumento di ${formatNumero(x)} €`, attivo: pagina.tipo === 'aumento' && pagina.importo === x }))),
            ...(Object.keys(TITOLI_GUIDE) as SlugGuida[]).map((s) => ({ href: pathGuida(s), testo: TITOLI_GUIDE[s].titolo, attivo: pagina.tipo === 'guida' && pagina.slug === s })),
            { href: PATH_GUIDE, testo: 'Tutte le guide →' },
          ]}
        />
      )}
      {con2027 && <Fonti />}
      {faq.length > 0 && <ListaFaq faq={faq} />}
    </>
  )
}
