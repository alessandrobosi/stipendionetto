/**
 * Testi dell'interfaccia in italiano: sono il riferimento per le altre lingue (stessa forma, vedi tipo Testi).
 * Le funzioni ricevono importi già formattati nella lingua della pagina.
 */
import type { ReactNode } from 'react'
import { FAQ as FAQ_IT, type Faq } from '../content/faq'
import type { RegimeRientro } from '../lib/rientro'
import type { Ccnl } from '../lib/ccnl'

export interface VoceGlossario {
  termine: string
  spiegazione: string
}

export interface Testi {
  meta: {
    title: (anno: number) => string
    description: (anno: number) => string
    ogTitle: (anno: number) => string
    ogDescription: (anno: number) => string
    ogImageAlt: (anno: number) => string
    appName: (anno: number) => string
    appDescription: (anno: number) => string
  }
  header: {
    brandAria: string
    navAria: string
    calcolatore: string
    nettoPerRal: string
    nettoALordo: string
    faq: string
    badge: (anno: number) => string
    lingueAria: string
  }
  hero: {
    kicker: (anno: number) => string
    h1: ReactNode
    sottotitolo: string
    /** Avviso ben visibile che il calcolo vale solo per l'Italia (solo lingue straniere) */
    avviso: string | null
    /** Riga in più per chi viene dall'estero (solo lingue straniere) */
    expat: ReactNode | null
    punti: string[]
  }
  footer: {
    descrizione: (anno: number) => string
    navAria: string
    calcola: string
    tabellaRal: string
    ralPerNetto: string
    classifica: string
    metodo: string
    faq: string
    privacy: string
    cookie: string
    fattoIn: (anno: number) => string
    caffe: string
  }
  /** Box per sostenere il sito (Buy Me a Coffee) */
  supporto: {
    titolo: string
    testo: string
    cta: string
  }
  app: {
    salta: string
    calcolaEsatto: string
    calcolatoreAria: string
    ralDaChiedere: string
    nettoAlMese: string
  }
  form: {
    aria: string
    tipoCalcoloAria: string
    lordoNetto: string
    nettoLordo: string
    ralLabel: string
    ralHint: string
    nettoLabel: string
    nettoHint: string
    annoLabel: string
    annoHint: string
    annoNota2027: (definitiva: boolean) => string
    mensilitaLabel: string
    mensilitaHint: string
    regioneLabel: string
    contrattoLabel: string
    contrattoAria: string
    indeterminato: string
    determinato: string
    avanzate: string
    apprendista: string
    apprendistaHint: string
    coniuge: string
    coniugeHint: string
    figli: string
    figliAl: string
    quotaFigliAria: string
    notaFigli: string
    altriFamiliari: string
    trattamento: string
    trattamentoHint: string
    giorni: string
    comunale: string
    welfare: string
    welfareHint: string
    ccnl: string
    ccnlHint: string
    ccnlOpzioni: Record<Ccnl, string>
    /** m = mensilità del CCNL, null se non fisse */
    ccnlNota: (m: number | null) => string
    rientro: string
    rientroHint: string
    rientroOpzioni: Record<RegimeRientro, string>
    /** Spiegazione breve: pct = quota tassata, nuovo = regime dal 2024 */
    rientroNota: (pct: number, nuovo: boolean) => string
    diminuisci: (x: string) => string
    aumenta: (x: string) => string
  }
  risultato: {
    aria: string
    titoloNetto: string
    titoloRal: string
    sottoRal: (netto: string, m: number) => ReactNode
    sottoNetto: (annuo: string, m: number) => ReactNode
    consiglio: (ral: string) => string
    tiResta: string
    delLordo: (p: string) => string
    ral: string
    inps: string
    irpef: string
    addizionali: string
    bonus: string
    welfare: string
    condividiTestoRal: (netto: string, ral: string) => string
    condividiTestoNetto: (ral: string, netto: string, m: number) => string
    condividi: string
    copiato: string
    dettaglio: string
    disclaimer: (anno: number) => string
  }
  dettaglio: {
    titolo: string
    sottotitolo: string
    tabsAria: string
    grafico: string
    passoPasso: string
    ciambellaAria: string
    restaATe: string
    nettoPerTe: string
    inps: string
    irpef: string
    addizionali: string
    alMese: string
    ral: string
    inpsCarico: string
    inpsNota: (aliquota: string, soglia: string | null) => string
    imponibile: string
    quotaRientro: string
    quotaRientroNota: (pct: number) => string
    imponibileIrpef: string
    irpefLorda: string
    irpefLordaNota: (limite: string) => string
    detrazioneLavoro: string
    detrazioniFamiliari: string
    detrazioneCuneo: string
    detrazioneCuneoNota: string
    irpefNetta: string
    irpefNettaNota: string
    addRegionale: (regione: string) => string
    addComunale: string
    addComunaleNota: (p: string) => string
    trattamento: string
    trattamentoNota: string
    sommaEsente: string
    sommaEsenteNota: string
    welfare: string
    nettoAnnuo: string
    nettoMensile: (m: number) => string
    sottoSoglia: string
  }
  vibe: {
    titolo: string
    sottotitolo: string
    oraria: string
    oreNota: (ore: string) => string
    giornaliera: string
    giorniNota: (g: number) => string
    freedom: string
    freedomNota: string
    permetti: (netto: string, m: number) => ReactNode
    equivalenti: [string, string, string, string]
    notaPrezzi: string
  }
  tabella: {
    titolo: (anno: number) => string
    sottotitolo: (regione: string, m: number, contratto: string) => string
    caption: string
    ral: string
    nettoMese: string
    nettoAnno: string
    tiResta: string
    dettaglio: string
    calcolaCon: (ral: string) => string
    linkDettaglio: string
  }
  popolari: {
    titolo: string
    nota: string | null
    nettoPerRal: string
    ralPerNetto: string
    kLordi: (k: string) => string
    netti: (n: string) => string
    tutte: string
    tutti: string
  }
  faq: {
    titolo: string
    lista: () => Faq[]
  }
  glossario: { titolo: string; sottotitolo: string; voci: VoceGlossario[] } | null
}

export const it: Testi = {
  meta: {
    title: (a) => `Calcolo Stipendio Netto ${a}: da lordo a netto in 3 secondi | StipendioNetto`,
    description: (a) =>
      `Calcola lo stipendio netto ${a} dalla RAL: IRPEF, contributi INPS, addizionali regionali, detrazioni e cuneo fiscale aggiornati. Gratis, senza pubblicità.`,
    ogTitle: (a) => `Calcolo Stipendio Netto ${a} | StipendioNetto`,
    ogDescription: (a) => `Da lordo a netto in 3 secondi, con IRPEF ${a}, INPS, addizionali e cuneo fiscale.`,
    ogImageAlt: (a) => `StipendioNetto: da lordo a netto in 3 secondi, calcolatore stipendio netto ${a}`,
    appName: (a) => `Calcolo Stipendio Netto ${a}`,
    appDescription: (a) =>
      `Calcolatore dello stipendio netto in Italia per il ${a}: dalla RAL al netto mensile con IRPEF, INPS, addizionali regionali e comunali, detrazioni e cuneo fiscale.`,
  },
  header: {
    brandAria: 'StipendioNetto, home',
    navAria: 'Sezioni',
    calcolatore: 'Calcolatore',
    nettoPerRal: 'Netto per RAL',
    nettoALordo: 'Da netto a lordo',
    faq: 'FAQ',
    badge: (a) => `IRPEF ${a} aggiornata`,
    lingueAria: 'Lingua',
  },
  hero: {
    kicker: (a) => `Calcolo stipendio netto ${a}`,
    h1: (
      <>
        Quanto ti entra <span className="text-neon">davvero</span> in tasca?
      </>
    ),
    sottotitolo: 'Metti la RAL, ti diciamo il netto al mese. Oppure il contrario. Niente pubblicità, niente sbatti.',
    avviso: null,
    expat: null,
    punti: ['Risultato in tempo reale', 'Calcolo spiegato passo passo', 'Nessun dato salvato'],
  },
  footer: {
    descrizione: (a) =>
      `Calcolatore dello stipendio netto ${a} per lavoratori dipendenti in Italia. I risultati sono stime basate sulla normativa fiscale vigente e non sostituiscono la busta paga o il parere di un consulente del lavoro.`,
    navAria: 'Link utili',
    calcola: 'Calcola il netto',
    tabellaRal: 'Tabella netto per RAL',
    ralPerNetto: 'Che RAL serve per un netto',
    classifica: 'Netto per regione',
    metodo: 'Metodo e fonti',
    faq: 'Domande frequenti',
    privacy: 'Privacy policy',
    cookie: 'Cookie policy: zero cookie',
    fattoIn: (a) => `Fatto in Italia · ${a}`,
    caffe: 'Offrimi un caffè',
  },
  supporto: {
    titolo: 'Ti è stato utile?',
    testo: 'Questo sito è gratuito e senza pubblicità. Se ti ha fatto risparmiare tempo, puoi offrirmi un caffè: aiuta a tenerlo aggiornato e senza banner.',
    cta: 'Offrimi un caffè',
  },
  app: {
    salta: 'Vai al calcolatore',
    calcolaEsatto: 'Calcola il tuo netto esatto',
    calcolatoreAria: 'Calcolatore',
    ralDaChiedere: 'RAL da chiedere',
    nettoAlMese: 'Netto al mese',
  },
  form: {
    aria: 'Calcolatore stipendio netto',
    tipoCalcoloAria: 'Tipo di calcolo',
    lordoNetto: 'Lordo → Netto',
    nettoLordo: 'Netto → Lordo',
    ralLabel: 'La tua RAL',
    ralHint: 'Retribuzione Annua Lorda',
    nettoLabel: 'Il netto che vuoi al mese',
    nettoHint: 'Ti diciamo la RAL da chiedere',
    annoLabel: 'Anno',
    annoHint: 'Regole fiscali',
    annoNota2027: (definitiva) => 'Nel 2027 il 33% di IRPEF arriva fino a 55.000 € (era 50.000).' + (definitiva ? '' : ' Il testo è approvato dalla Camera e attende il voto finale del Senato.') + ' Soglia INPS e addizionali 2027 non sono ancora pubblicate: usiamo quelle 2026.',
    mensilitaLabel: 'Mensilità',
    mensilitaHint: "Quante buste paga all'anno",
    regioneLabel: 'Dove vivi',
    contrattoLabel: 'Contratto',
    contrattoAria: 'Tipo di contratto',
    indeterminato: 'Indeterminato',
    determinato: 'Determinato',
    avanzate: 'Famiglia, apprendistato e altri dettagli',
    apprendista: 'Apprendistato',
    apprendistaHint: 'Contributi INPS ridotti al 5,84%',
    coniuge: 'Coniuge a carico',
    coniugeHint: 'Reddito annuo del coniuge sotto i 2.840,51 €',
    figli: 'Figli a carico (21-29 anni)',
    figliAl: 'Figli a carico al',
    quotaFigliAria: 'Percentuale di carico dei figli',
    notaFigli: "I figli sotto i 21 anni non danno detrazioni in busta paga: ci pensa l'assegno unico INPS.",
    altriFamiliari: 'Altri familiari a carico',
    trattamento: 'Trattamento integrativo',
    trattamentoHint: "L'ex bonus 100 € al mese, per redditi fino a 28.000 €",
    giorni: 'Giorni lavorati',
    comunale: 'Add. comunale',
    welfare: 'Welfare / benefit',
    welfareHint: '€/anno',
    ccnl: 'Contratto collettivo (CCNL)',
    ccnlHint: 'Facoltativo: imposta le mensilità del tuo contratto',
    ccnlOpzioni: {
      no: 'Non specificato',
      commercio: 'Commercio e terziario',
      metalmeccanico: 'Metalmeccanico industria',
      bancario: 'Bancario (credito ABI)',
      alimentare: 'Industria alimentare',
      assicurazioni: 'Assicurazioni (ANIA)',
      chimico: 'Chimico e chimico-farmaceutico',
      elettrico: 'Elettrico',
      farmacie: 'Farmacie private',
      gasAcqua: 'Gas e acqua',
      gommaPlastica: 'Gomma e plastica',
      grafica: 'Grafica ed editoria',
      logistica: 'Logistica, trasporto merci e spedizione',
      multiservizi: 'Pulizie e multiservizi',
      pubblico: 'Pubblico impiego',
      sanitaPrivata: 'Sanità privata (AIOP, non medici)',
      studi: 'Studi professionali',
      telecomunicazioni: 'Telecomunicazioni',
      tessile: 'Tessile e abbigliamento',
      turismo: 'Turismo e pubblici esercizi',
      vigilanza: 'Vigilanza privata',
      altro: 'Altro contratto',
    },
    ccnlNota: (m) =>
      (m === 14 ? 'Il tuo CCNL prevede 14 mensilità: la quattordicesima arriva di solito tra giugno e luglio.' : m === 13 ? 'Il tuo CCNL prevede 13 mensilità: la tredicesima arriva a dicembre.' : 'Controlla in busta paga o nel contratto quante mensilità hai e sceglile qui sopra.') +
      ' Il netto annuo non cambia, cambia quanto prendi ogni mese. Minimi di livello e fondo pensione di categoria non sono inclusi nella stima.',
    rientro: 'Rientro dei cervelli (impatriati)',
    rientroHint: "Hai spostato la residenza fiscale in Italia dall'estero?",
    rientroOpzioni: {
      no: 'No, regole ordinarie',
      nuovo: 'Trasferito dal 2024 · tassato il 50%',
      nuovoFigli: 'Dal 2024 con figlio minorenne · tassato il 40%',
      previgente: 'Trasferito fino al 2023 · tassato il 30% (10% al Sud)',
      previgenteProroga: 'Fino al 2023, proroga anni 6-10 · tassato il 50%',
      previgenteProroga3: 'Proroga con 3+ figli minorenni · tassato il 10%',
    },
    rientroNota: (pct, nuovo) =>
      nuovo
        ? `IRPEF e addizionali solo sul ${pct}% del reddito di lavoro (fino a 600.000 €), per 5 anni. I contributi INPS restano pieni. Servono: 3 anni di residenza all'estero (6-7 se resti con lo stesso datore o gruppo), impegno a restare 4 anni, alta qualificazione.`
        : `IRPEF e addizionali solo sul ${pct}% del reddito di lavoro. I contributi INPS restano pieni. È il vecchio regime: vale solo per chi si è trasferito entro il 2023.`,
    diminuisci: (x) => `Diminuisci ${x}`,
    aumenta: (x) => `Aumenta ${x}`,
  },
  risultato: {
    aria: 'Risultato',
    titoloNetto: 'Il tuo netto al mese',
    titoloRal: 'La RAL da chiedere',
    sottoRal: (netto, m) => (
      <>
        lordi l'anno per avere <span className="font-semibold">{netto}</span> netti × {m} mensilità
      </>
    ),
    sottoNetto: (annuo, m) => (
      <>
        per {m} mensilità · <span className="font-semibold">{annuo}</span> netti l'anno
      </>
    ),
    consiglio: (ral) => `Al colloquio arrotonda per eccesso: tratta su ${ral}`,
    tiResta: 'Ti resta',
    delLordo: (p) => `${p} del lordo`,
    ral: 'RAL',
    inps: 'Contributi INPS',
    irpef: 'IRPEF (dopo le detrazioni)',
    addizionali: 'Addizionali regionale e comunale',
    bonus: 'Bonus cuneo e trattamento integrativo',
    welfare: 'Welfare / benefit',
    condividiTestoRal: (netto, ral) => `Per prendere ${netto} netti al mese serve una RAL di ${ral}. Calcola la tua:`,
    condividiTestoNetto: (ral, netto, m) => `Con una RAL di ${ral} entrano ${netto} netti al mese (${m} mensilità). Calcola il tuo:`,
    condividi: 'Condividi',
    copiato: 'Link copiato',
    dettaglio: 'Dettaglio ↓',
    disclaimer: (a) => `Stima per lavoro dipendente con le regole fiscali ${a}. Il netto reale dipende da CCNL, altri redditi e conguagli.`,
  },
  dettaglio: {
    titolo: 'Dove finiscono i tuoi soldi',
    sottotitolo: 'Ogni euro della tua RAL, spiegato senza giri di parole.',
    tabsAria: 'Tipo di dettaglio',
    grafico: 'Grafico',
    passoPasso: 'Calcolo passo passo',
    ciambellaAria: 'Ripartizione della RAL',
    restaATe: 'resta a te',
    nettoPerTe: 'Netto per te',
    inps: 'Contributi INPS',
    irpef: 'IRPEF',
    addizionali: 'Addizionali',
    alMese: '/mese',
    ral: 'Retribuzione annua lorda (RAL)',
    inpsCarico: 'Contributi INPS a tuo carico',
    inpsNota: (aliquota, soglia) => `${aliquota} della RAL${soglia ? ' + 1% sopra ' + soglia : ''}`,
    imponibile: 'Imponibile fiscale',
    quotaRientro: 'Quota esente rientro dei cervelli',
    quotaRientroNota: (pct) => `Tassato solo il ${pct}% del reddito di lavoro`,
    imponibileIrpef: 'Imponibile IRPEF',
    irpefLorda: 'IRPEF lorda',
    irpefLordaNota: (limite) => `23% fino a 28.000 € · 33% fino a ${limite} € · 43% oltre`,
    detrazioneLavoro: 'Detrazione lavoro dipendente',
    detrazioniFamiliari: 'Detrazioni familiari a carico',
    detrazioneCuneo: 'Detrazione cuneo fiscale',
    detrazioneCuneoNota: 'Per redditi tra 20.000 e 40.000 €',
    irpefNetta: 'IRPEF netta',
    irpefNettaNota: 'IRPEF lorda meno le detrazioni (minimo zero)',
    addRegionale: (r) => `Addizionale regionale ${r}`,
    addComunale: 'Addizionale comunale',
    addComunaleNota: (p) => `${p} dell'imponibile`,
    trattamento: 'Trattamento integrativo',
    trattamentoNota: 'Ex bonus 100 €',
    sommaEsente: 'Somma esente cuneo fiscale',
    sommaEsenteNota: 'Per redditi fino a 20.000 €, non tassata',
    welfare: 'Welfare / fringe benefit',
    nettoAnnuo: 'Netto annuo',
    nettoMensile: (m) => `Netto mensile (÷ ${m})`,
    sottoSoglia: 'Sei sotto la soglia di imposta: niente IRPEF e niente addizionali',
  },
  vibe: {
    titolo: 'Il tuo stipendio, in pratica',
    sottotitolo: 'Il tuo netto tradotto in cose che capiamo tutti.',
    oraria: 'Paga oraria netta',
    oreNota: (ore) => `su circa ${ore} ore lavorate l'anno`,
    giornaliera: 'Ogni giorno di lavoro',
    giorniNota: (g) => `su ${g} giorni lavorativi`,
    freedom: 'Il tuo Tax Freedom Day',
    freedomNota: 'fino a quel giorno lavori per pagare tasse e contributi',
    permetti: (netto, m) => (
      <>
        Con <span className="font-semibold text-paper">{netto}</span> al mese ({m} mensilità) ti puoi permettere…
      </>
    ),
    equivalenti: ['caffè al bar', 'spritz', 'pizze margherita', 'mesi di streaming'],
    notaPrezzi: "Prezzi medi indicativi. Sì, lo sappiamo: l'affitto se ne mangia metà.",
  },
  tabella: {
    titolo: (a) => `Tabella stipendio netto ${a} per RAL`,
    sottotitolo: (r, m, c) =>
      `${r}, ${m} mensilità, contratto ${c.toLowerCase()}. Tocca una riga per caricarla nel calcolatore, o apri il dettaglio con il confronto tra regioni.`,
    caption: 'Stipendio netto mensile e annuo per RAL da 15.000 a 100.000 euro',
    ral: 'RAL',
    nettoMese: 'Netto al mese',
    nettoAnno: "Netto all'anno",
    tiResta: 'Ti resta',
    dettaglio: 'Dettaglio',
    calcolaCon: (ral) => `Calcola con RAL ${ral}`,
    linkDettaglio: 'Dettaglio →',
  },
  popolari: {
    titolo: 'Le ricerche più comuni',
    nota: null,
    nettoPerRal: 'Netto mensile per RAL',
    ralPerNetto: 'RAL per netto mensile',
    kLordi: (k) => `${k}k lordi`,
    netti: (n) => `${n} netti`,
    tutte: 'Tutte →',
    tutti: 'Tutti →',
  },
  faq: {
    titolo: 'Domande frequenti',
    lista: () => FAQ_IT,
  },
  glossario: null,
}
