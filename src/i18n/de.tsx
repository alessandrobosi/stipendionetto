import { DEFAULT_INPUT, calcolaStipendio } from '../lib/stipendio'
import { formatEuro } from '../lib/format'
import type { Testi } from './it'
import type { RegimeRientro } from '../lib/rientro'

const netto = (ral: number) => formatEuro(calcolaStipendio({ ...DEFAULT_INPUT, ral }).nettoMensile)
const nettoRc = (ral: number, rientro: RegimeRientro = 'no') =>
  formatEuro(calcolaStipendio({ ...DEFAULT_INPUT, ral, rientro }).nettoMensile)

export const de: Testi = {
  meta: {
    title: (a) => `Brutto-Netto-Rechner Italien ${a}: Nettogehalt für Expats | StipendioNetto`,
    description: (a) =>
      `Du arbeitest in Italien oder ziehst bald hin? Rechne dein Bruttojahresgehalt (RAL) mit den italienischen Regeln ${a} in dein monatliches Nettogehalt um: IRPEF, INPS, regionale Zuschläge und Abzüge. Kostenlos, ohne Werbung.`,
    ogTitle: (a) => `Brutto-Netto-Rechner Italien ${a} | StipendioNetto`,
    ogDescription: (a) => `Von brutto zu netto in 3 Sekunden, mit italienischer Einkommensteuer (IRPEF) ${a}, INPS und Zuschlägen.`,
    ogImageAlt: (a) => `StipendioNetto: Brutto-Netto-Rechner Italien ${a}`,
    appName: (a) => `Brutto-Netto-Rechner Italien ${a}`,
    appDescription: (a) =>
      `Nettogehaltsrechner für Arbeitnehmer in Italien (${a}): vom Bruttojahresgehalt (RAL) zum monatlichen Netto mit IRPEF, INPS, regionalen und kommunalen Zuschlägen, Steuerabzügen und Entlastung beim Steuerkeil.`,
  },
  header: {
    brandAria: 'StipendioNetto, Startseite',
    navAria: 'Bereiche',
    calcolatore: 'Rechner',
    nettoPerRal: 'Gehaltstabellen',
    nettoALordo: 'Netto zu brutto',
    faq: 'FAQ',
    badge: (a) => `Italienisches Steuerrecht ${a}`,
    lingueAria: 'Sprache',
  },
  hero: {
    kicker: (a) => `Brutto-Netto-Rechner Italien ${a}`,
    h1: (
      <>
        Wie viel bleibt dir in Italien <span className="text-neon">wirklich</span>?
      </>
    ),
    sottotitolo: 'Gib dein Bruttojahresgehalt ein, wir sagen dir dein Netto pro Monat. Oder umgekehrt. Ohne Werbung, ohne Stress.',
    avviso: 'Nur für Gehälter in Italien',
    expat: (
      <>
        Gemacht für Expats und alle, die in Italien arbeiten oder bald anfangen: Gerechnet wird nach{' '}
        <span className="text-paper">italienischem Steuerrecht</span> für in Italien steuerlich Ansässige, nicht nach den Regeln deines Heimatlandes.
      </>
    ),
    punti: ['Ergebnis in Echtzeit', 'Rechnung Schritt für Schritt', 'Keine Daten gespeichert'],
  },
  footer: {
    descrizione: (a) =>
      `Nettogehaltsrechner ${a} für Arbeitnehmer in Italien nach italienischem Steuerrecht. Die Ergebnisse sind Schätzungen und ersetzen weder die Gehaltsabrechnung noch die Beratung durch einen Lohnberater (consulente del lavoro).`,
    navAria: 'Nützliche Links',
    calcola: 'Netto berechnen',
    tabellaRal: 'Netto nach Bruttogehalt (italienisch)',
    ralPerNetto: 'Nötiges Brutto für ein Netto (italienisch)',
    classifica: 'Netto nach Region (italienisch)',
    metodo: 'Methode und Quellen (italienisch)',
    faq: 'Häufige Fragen',
    privacy: 'Datenschutz (italienisch)',
    cookie: 'Cookie-Richtlinie: null Cookies',
    fattoIn: (a) => `Made in Italy · ${a}`,
    caffe: 'Spendier mir einen Kaffee',
  },
  supporto: {
    titolo: 'War das hilfreich?',
    testo: 'Diese Seite ist kostenlos und werbefrei. Wenn sie dir Zeit gespart hat, kannst du mir einen Kaffee spendieren: Das hilft, sie aktuell und werbefrei zu halten.',
    cta: 'Spendier mir einen Kaffee',
  },
  app: {
    salta: 'Zum Rechner',
    calcolaEsatto: 'Berechne dein genaues Netto',
    calcolatoreAria: 'Rechner',
    ralDaChiedere: 'Brutto zum Verhandeln',
    nettoAlMese: 'Netto pro Monat',
  },
  form: {
    aria: 'Brutto-Netto-Rechner Italien',
    tipoCalcoloAria: 'Art der Berechnung',
    lordoNetto: 'Brutto → Netto',
    nettoLordo: 'Netto → Brutto',
    ralLabel: 'Dein Bruttogehalt (RAL)',
    ralHint: 'Bruttojahresgehalt',
    nettoLabel: 'Gewünschtes Netto pro Monat',
    nettoHint: 'Wir sagen dir das nötige Brutto',
    annoLabel: 'Jahr',
    annoHint: 'Steuerregeln',
    annoNota2027: (definitiva) => '2027 gilt der IRPEF-Satz von 33 % bis 55.000 € (vorher 50.000).' + (definitiva ? '' : ' Die Abgeordnetenkammer hat zugestimmt, die Schlussabstimmung im Senat steht noch aus.') + ' INPS-Schwelle und lokale Zuschläge 2027 sind noch nicht veröffentlicht: Wir verwenden die Werte von 2026.',
    mensilitaLabel: 'Gehälter pro Jahr',
    mensilitaHint: 'Abrechnungen pro Jahr (13., 14. Gehalt)',
    regioneLabel: 'Wo du wohnst',
    contrattoLabel: 'Vertrag',
    contrattoAria: 'Vertragsart',
    indeterminato: 'Unbefristet',
    determinato: 'Befristet',
    avanzate: 'Familie, Ausbildung und weitere Details',
    apprendista: 'Ausbildungsvertrag (apprendistato)',
    apprendistaHint: 'INPS-Beiträge auf 5,84 % reduziert',
    coniuge: 'Unterhaltsberechtigter Ehepartner',
    coniugeHint: 'Jahreseinkommen des Ehepartners unter 2.840,51 €',
    figli: 'Unterhaltsberechtigte Kinder (21-29 Jahre)',
    figliAl: 'Kinder zu',
    quotaFigliAria: 'Anteil der Kinder',
    notaFigli: 'Kinder unter 21 bringen keinen Abzug auf der Gehaltsabrechnung: dafür gibt es das einheitliche Kindergeld der INPS (assegno unico).',
    altriFamiliari: 'Weitere unterhaltsberechtigte Angehörige',
    trattamento: 'Trattamento integrativo',
    trattamentoHint: 'Früherer Bonus von 100 € im Monat, für Einkommen bis 28.000 €',
    giorni: 'Arbeitstage',
    comunale: 'Gemeindezuschlag',
    welfare: 'Welfare / Benefits',
    welfareHint: '€/Jahr',
    ccnl: 'Tarifvertrag (CCNL)',
    ccnlHint: 'Optional: legt die Anzahl der Monatsgehälter fest',
    ccnlOpzioni: {
      no: 'Nicht angegeben',
      commercio: 'Handel und Dienstleistungen',
      metalmeccanico: 'Metall- und Elektroindustrie',
      bancario: 'Banken (ABI)',
      alimentare: 'Lebensmittelindustrie',
      assicurazioni: 'Versicherungen (ANIA)',
      chimico: 'Chemie und Pharma',
      elettrico: 'Elektrizitätswirtschaft',
      farmacie: 'Private Apotheken',
      gasAcqua: 'Gas- und Wasserversorgung',
      gommaPlastica: 'Gummi und Kunststoff',
      grafica: 'Druck und Verlag',
      logistica: 'Logistik und Güterverkehr',
      multiservizi: 'Reinigung und Facility-Services',
      pubblico: 'Öffentlicher Dienst',
      sanitaPrivata: 'Private Kliniken (AIOP, nichtärztliches Personal)',
      studi: 'Freiberufliche Kanzleien',
      telecomunicazioni: 'Telekommunikation',
      tessile: 'Textil und Bekleidung',
      turismo: 'Tourismus und Gastgewerbe',
      vigilanza: 'Private Sicherheitsdienste',
      altro: 'Anderer Tarifvertrag',
    },
    ccnlNota: (m) =>
      (m === 14 ? 'Dein Tarifvertrag sieht 14 Monatsgehälter vor: das 14. kommt meist im Juni oder Juli.' : m === 13 ? 'Dein Tarifvertrag sieht 13 Monatsgehälter vor: das 13. kommt im Dezember.' : 'Schau auf deiner Gehaltsabrechnung oder im Vertrag nach, wie viele Monatsgehälter du bekommst, und wähle sie oben.') +
      ' Das Jahresnetto bleibt gleich, nur jede einzelne Abrechnung ändert sich. Tarifliche Mindestlöhne und der Branchen-Pensionsfonds sind nicht berücksichtigt.',
    rientro: 'Impatriati-Regelung (Zuzug nach Italien)',
    rientroHint: 'Hast du deinen steuerlichen Wohnsitz aus dem Ausland nach Italien verlegt?',
    rientroOpzioni: {
      no: 'Nein, normale Regeln',
      nuovo: 'Zuzug ab 2024 · 50% steuerpflichtig',
      nuovoFigli: 'Ab 2024 mit minderjährigem Kind · 40% steuerpflichtig',
      previgente: 'Zuzug bis 2023 · 30% steuerpflichtig (10% im Süden)',
      previgenteProroga: 'Bis 2023, Verlängerung Jahr 6-10 · 50% steuerpflichtig',
      previgenteProroga3: 'Verlängerung mit 3+ minderjährigen Kindern · 10% steuerpflichtig',
    },
    rientroNota: (pct, nuovo) =>
      nuovo
        ? `IRPEF und Zuschläge nur auf ${pct}% des Arbeitseinkommens (bis 600.000 €), für 5 Jahre. INPS-Beiträge bleiben voll. Voraussetzungen: 3 Jahre steuerlicher Wohnsitz im Ausland (6-7, wenn du beim selben Arbeitgeber oder Konzern bleibst), Verpflichtung, 4 Jahre zu bleiben, und hohe Qualifikation.`
        : `IRPEF und Zuschläge nur auf ${pct}% des Arbeitseinkommens. INPS-Beiträge bleiben voll. Das ist die alte Regelung: Sie gilt nur, wenn du bis Ende 2023 umgezogen bist.`,
    diminuisci: (x) => `${x} verringern`,
    aumenta: (x) => `${x} erhöhen`,
  },
  risultato: {
    aria: 'Ergebnis',
    titoloNetto: 'Dein Netto pro Monat',
    titoloRal: 'Das Brutto zum Verhandeln',
    sottoRal: (netto, m) => (
      <>
        brutto im Jahr für <span className="font-semibold">{netto}</span> netto × {m} Gehälter
      </>
    ),
    sottoNetto: (annuo, m) => (
      <>
        bei {m} Gehältern · <span className="font-semibold">{annuo}</span> netto im Jahr
      </>
    ),
    consiglio: (ral) => `Im Vorstellungsgespräch aufrunden: verhandle auf ${ral}`,
    tiResta: 'Dir bleiben',
    delLordo: (p) => `${p} vom Brutto`,
    ral: 'Bruttogehalt (RAL)',
    inps: 'INPS-Sozialbeiträge',
    irpef: 'IRPEF (nach Abzügen)',
    addizionali: 'Regional- und Gemeindezuschlag',
    bonus: 'Steuerkeil-Bonus und trattamento integrativo',
    welfare: 'Welfare / Benefits',
    condividiTestoRal: (netto, ral) => `Für ${netto} netto im Monat in Italien brauchst du ${ral} brutto. Rechne deins aus:`,
    condividiTestoNetto: (ral, netto, m) => `Mit ${ral} brutto in Italien bleiben ${netto} netto im Monat (${m} Gehälter). Rechne deins aus:`,
    condividi: 'Teilen',
    copiato: 'Link kopiert',
    dettaglio: 'Details ↓',
    disclaimer: (a) => `Schätzung für in Italien steuerlich ansässige Arbeitnehmer nach italienischem Steuerrecht ${a}. Das tatsächliche Netto hängt vom Tarifvertrag (CCNL), weiteren Einkünften und Ausgleichsbuchungen ab.`,
  },
  dettaglio: {
    titolo: 'Wohin dein Geld geht',
    sottotitolo: 'Jeder Euro deines Bruttogehalts, ohne Umschweife erklärt.',
    tabsAria: 'Art der Aufschlüsselung',
    grafico: 'Diagramm',
    passoPasso: 'Schritt für Schritt',
    ciambellaAria: 'Aufteilung des Bruttogehalts',
    restaATe: 'bleibt dir',
    nettoPerTe: 'Netto für dich',
    inps: 'INPS-Beiträge',
    irpef: 'IRPEF',
    addizionali: 'Zuschläge',
    alMese: '/Monat',
    ral: 'Bruttojahresgehalt (RAL)',
    inpsCarico: 'Deine INPS-Sozialbeiträge',
    inpsNota: (aliquota, soglia) => `${aliquota} vom Brutto${soglia ? ' + 1 % über ' + soglia : ''}`,
    imponibile: 'Zu versteuerndes Einkommen',
    quotaRientro: 'Steuerfreier Anteil Impatriati',
    quotaRientroNota: (pct) => `Nur ${pct}% des Arbeitseinkommens werden besteuert`,
    imponibileIrpef: 'Bemessungsgrundlage IRPEF',
    irpefLorda: 'IRPEF brutto',
    irpefLordaNota: (limite) => `23 % bis 28.000 € · 33 % bis ${limite} € · 43 % darüber`,
    detrazioneLavoro: 'Abzug für Arbeitnehmer',
    detrazioniFamiliari: 'Abzüge für Angehörige',
    detrazioneCuneo: 'Steuerkeil-Abzug',
    detrazioneCuneoNota: 'Für Einkommen zwischen 20.000 und 40.000 €',
    irpefNetta: 'IRPEF netto',
    irpefNettaNota: 'IRPEF brutto minus Abzüge (mindestens null)',
    addRegionale: (r) => `Regionalzuschlag ${r}`,
    addComunale: 'Gemeindezuschlag',
    addComunaleNota: (p) => `${p} des zu versteuernden Einkommens`,
    trattamento: 'Trattamento integrativo',
    trattamentoNota: 'Früherer 100-€-Bonus',
    sommaEsente: 'Steuerfreier Steuerkeil-Betrag',
    sommaEsenteNota: 'Für Einkommen bis 20.000 €, steuerfrei',
    welfare: 'Welfare / Sachbezüge',
    nettoAnnuo: 'Netto pro Jahr',
    nettoMensile: (m) => `Netto pro Monat (÷ ${m})`,
    sottoSoglia: 'Du liegst unter der Steuergrenze: keine IRPEF und keine Zuschläge',
  },
  vibe: {
    titolo: 'Dein Gehalt im Alltag',
    sottotitolo: 'Dein Netto übersetzt in Dinge, die jeder versteht.',
    oraria: 'Netto-Stundenlohn',
    oreNota: (ore) => `bei rund ${ore} Arbeitsstunden im Jahr`,
    giornaliera: 'Jeder Arbeitstag',
    giorniNota: (g) => `bei ${g} Arbeitstagen`,
    freedom: 'Dein Tax Freedom Day',
    freedomNota: 'bis zu diesem Tag arbeitest du für Steuern und Abgaben',
    permetti: (netto, m) => (
      <>
        Mit <span className="font-semibold text-paper">{netto}</span> im Monat ({m} Gehälter) kannst du dir leisten…
      </>
    ),
    equivalenti: ['Espressi an der Bar', 'Spritz', 'Pizze Margherita', 'Monate Streaming'],
    notaPrezzi: 'Ungefähre Durchschnittspreise in Italien. Ja, wir wissen es: die Miete frisst die Hälfte.',
  },
  tabella: {
    titolo: (a) => `Nettogehalt-Tabelle Italien ${a} nach Bruttogehalt`,
    sottotitolo: (r, m, c) =>
      `${r}, ${m} Gehälter, ${c.toLowerCase()}er Vertrag. Tippe auf eine Zeile, um sie in den Rechner zu laden, oder öffne die Detailseite (italienisch) mit dem Vergleich der Regionen.`,
    caption: 'Monatliches und jährliches Netto für Bruttogehälter von 15.000 bis 100.000 Euro',
    ral: 'Brutto (RAL)',
    nettoMese: 'Netto pro Monat',
    nettoAnno: 'Netto pro Jahr',
    tiResta: 'Dir bleiben',
    dettaglio: 'Details',
    calcolaCon: (ral) => `Mit ${ral} brutto berechnen`,
    linkDettaglio: 'Details →',
  },
  popolari: {
    titolo: 'Die häufigsten Suchanfragen',
    nota: 'Diese Detailseiten sind auf Italienisch: die Zahlen sind dieselben wie im Rechner.',
    nettoPerRal: 'Monatliches Netto nach Brutto',
    ralPerNetto: 'Nötiges Brutto für ein Monatsnetto',
    kLordi: (k) => `${k}k brutto`,
    netti: (n) => `${n} netto`,
    tutte: 'Alle →',
    tutti: 'Alle →',
  },
  faq: {
    titolo: 'Häufige Fragen',
    lista: () => [
      {
        domanda: 'Funktioniert der Rechner für Ausländer und Expats, die in Italien arbeiten?',
        risposta:
          'Ja. Er wendet das italienische Steuerrecht 2027 auf einen Arbeitnehmer an, der in Italien steuerlich ansässig ist, unabhängig von der Staatsangehörigkeit. Steuern anderer Länder berechnet er nicht. Wenn du in Italien nicht steuerlich ansässig bist oder von einem ausländischen Arbeitgeber entsandt wirst, kann dein Fall anders aussehen: kläre ihn mit einem Lohn- oder Steuerberater.',
      },
      {
        domanda: 'Was ist die RAL und was unterscheidet sie vom Netto?',
        risposta:
          'Die RAL (retribuzione annua lorda) ist das Bruttojahresgehalt, das in italienischen Stellenangeboten und Arbeitsverträgen steht. Das Netto ist das, was nach INPS-Sozialbeiträgen, der Einkommensteuer IRPEF und den regionalen und kommunalen Zuschlägen tatsächlich auf deinem Konto ankommt, plus eventuelle Boni über die Gehaltsabrechnung.',
      },
      {
        domanda: 'Wie wird das Nettogehalt in Italien berechnet?',
        risposta:
          'Vom Bruttogehalt werden die INPS-Beiträge des Arbeitnehmers (9,19 %) abgezogen, so ergibt sich das zu versteuernde Einkommen. Darauf wird die IRPEF nach Stufen berechnet, abzüglich des Arbeitnehmerabzugs, der Abzüge für Angehörige und des Steuerkeil-Abzugs. Danach werden Regional- und Gemeindezuschlag abgezogen und eventuelle Boni (trattamento integrativo und steuerfreier Steuerkeil-Betrag) addiert. Das Ergebnis ist das Jahresnetto, geteilt durch die Zahl der Gehälter.',
      },
      {
        domanda: 'Welche Stufen hat die italienische Einkommensteuer (IRPEF) 2027?',
        risposta:
          '2027 hat die IRPEF drei Stufen: 23 % bis 28.000 Euro, 33 % von 28.000 bis 55.000 Euro und 43 % über 55.000 Euro. Das Haushaltsgesetz 2027 hat die Grenze der zweiten Stufe angehoben, die 2026 bei 50.000 Euro lag. Die Änderung gilt nur für 2027.',
      },
      {
        domanda: 'Wie viel netto im Monat bei 30.000, 40.000 oder 50.000 Euro brutto in Italien?',
        risposta: `Bei 13 Gehältern, unbefristetem Vertrag, Wohnsitz in der Lombardei (Raum Mailand) und 0,8 % Gemeindezuschlag liegt das geschätzte Monatsnetto bei etwa ${netto(30_000)} bei 30.000 Euro brutto, ${netto(40_000)} bei 40.000 Euro und ${netto(50_000)} bei 50.000 Euro. Es ändert sich mit Region, Zahl der Gehälter und Angehörigen: nutze den Rechner für deinen Fall.`,
      },
      {
        domanda: 'Warum 13 oder 14 Gehälter?',
        risposta:
          'Fast alle Arbeitnehmer in Italien bekommen im Dezember ein 13. Gehalt (tredicesima), und manche Tarifverträge, etwa Handel und Tourismus, sehen ein 14. (quattordicesima) vor, meist im Juni oder Juli. Bei gleichem Brutto ist das Jahresnetto gleich: mit 14 Gehältern ist jede normale Abrechnung nur niedriger.',
      },
      {
        domanda: 'Ist die Impatriati-Regelung (Steuervorteil für Zuzügler nach Italien) berücksichtigt?',
        risposta: `Ja: Öffne "Familie, Ausbildung und weitere Details" und wähle deinen Fall unter "Impatriati-Regelung". Wenn du deinen steuerlichen Wohnsitz 2024 oder später nach Italien verlegt hast (Gesetzesdekret 209/2023, Art. 5), werden nur 50% des Arbeitseinkommens besteuert, oder 40%, wenn du mit einem minderjährigen Kind gekommen bist oder während der Regelung ein Kind geboren oder adoptiert wird, bis 600.000 Euro im Jahr und für 5 Jahre. Voraussetzungen: kein steuerlicher Wohnsitz in Italien in den 3 Jahren davor (6 oder 7, wenn du beim selben Arbeitgeber oder Konzern bleibst), Verpflichtung, 4 Jahre zu bleiben, Arbeit überwiegend in Italien und hohe Qualifikation. Die INPS-Beiträge werden auf das volle Gehalt gezahlt; IRPEF sowie regionaler und kommunaler Zuschlag werden auf das reduzierte Einkommen berechnet. Beispiel: Bei 60.000 Euro brutto in der Lombardei und 13 Gehältern steigt das Netto von etwa ${nettoRc(60_000)} auf ${nettoRc(60_000, 'nuovo')} im Monat. Bei sehr niedrigen Einkommen kann durch die geringere Brutto-IRPEF der Trattamento integrativo wegfallen, der Vorteil lohnt sich also erst ab etwa 15.000-20.000 Euro. Wer bis 2023 umgezogen ist, fällt unter die alte Regelung (Gesetzesdekret 147/2015) mit eigenen Prozentsätzen, die der Rechner ebenfalls kennt.`,
      },
      {
        domanda: 'Welche Region soll ich wählen?',
        risposta:
          'Die Region (und Gemeinde), in der du am 1. Januar deinen Wohnsitz hast: Sie bestimmt Regional- und Gemeindezuschlag. Der Regionalzuschlag liegt laut den Tabellen 2026, den zuletzt veröffentlichten, zwischen 1,23 % und 3,63 % des zu versteuernden Einkommens, der Gemeindezuschlag bei höchstens 0,8 % (0,9 % in Rom). In Südtirol (Bolzano) gelten besondere Freibeträge.',
      },
      {
        domanda: 'Wie genau ist das Ergebnis?',
        risposta:
          'Es ist eine verlässliche Schätzung für einen Arbeitnehmer mit nur einem Einkommen, nach den Steuerregeln 2027. INPS-Schwelle und Zuschläge 2027 sind noch nicht veröffentlicht, daher verwenden wir vorerst die Werte von 2026. Die echte Gehaltsabrechnung kann um einige Dutzend Euro abweichen, wegen des Tarifvertrags (CCNL), Ausgleichsbuchungen (conguaglio), einbehaltener Zuschläge aus dem Vorjahr und anderer Einkünfte oder absetzbarer Ausgaben.',
      },
    ],
  },
  glossario: {
    titolo: 'Glossar der italienischen Gehaltsabrechnung',
    sottotitolo: 'Die italienischen Begriffe, die du in Stellenangeboten und auf deiner busta paga (Gehaltsabrechnung) findest.',
    voci: [
      { termine: 'RAL', spiegazione: 'Retribuzione annua lorda: Bruttojahresgehalt, die Zahl in Stellenangeboten.' },
      { termine: 'Netto in busta', spiegazione: 'Nettogehalt: was jeden Monat tatsächlich auf deinem Konto landet.' },
      { termine: 'Tredicesima / quattordicesima', spiegazione: '13. und 14. Gehalt, im Dezember und (wenn dein Vertrag es vorsieht) im Sommer.' },
      { termine: 'IRPEF', spiegazione: 'Italienische Einkommensteuer, progressiv in drei Stufen (23 %, 33 %, 43 %).' },
      { termine: 'INPS', spiegazione: 'Nationales Sozialversicherungsinstitut: Arbeitnehmer zahlen 9,19 % vom Brutto.' },
      { termine: 'Addizionali', spiegazione: 'Regional- und Gemeindezuschläge auf die Einkommensteuer, je nach Wohnort.' },
      { termine: 'Detrazioni', spiegazione: 'Steuerabzüge, die die IRPEF senken: für Arbeitnehmer, Angehörige und den Steuerkeil.' },
      { termine: 'CCNL', spiegazione: 'Nationaler Tarifvertrag deiner Branche: legt Mindestlohn, Zahl der Gehälter und Zulagen fest.' },
      { termine: 'Conguaglio', spiegazione: 'Steuerlicher Ausgleich auf der Abrechnung, meist im Dezember oder beim Jobwechsel.' },
      { termine: 'Codice fiscale', spiegazione: 'Italienische Steuernummer: brauchst du für Einstellung und Gehalt.' },
    ],
  },
}
