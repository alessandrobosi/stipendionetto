import { DEFAULT_INPUT, calcolaStipendio } from '../lib/stipendio'
import { formatEuro } from '../lib/format'
import type { Testi } from './it'
import type { RegimeRientro } from '../lib/rientro'

const netto = (ral: number) => formatEuro(calcolaStipendio({ ...DEFAULT_INPUT, ral }).nettoMensile)
const nettoRc = (ral: number, rientro: RegimeRientro = 'no') =>
  formatEuro(calcolaStipendio({ ...DEFAULT_INPUT, ral, rientro }).nettoMensile)

export const en: Testi = {
  meta: {
    title: (a) => `Italy Net Salary Calculator ${a}: gross to net for expats | StipendioNetto`,
    description: (a) =>
      `Working in Italy or moving there? Turn your gross annual salary (RAL) into your monthly net pay with ${a} Italian rules: IRPEF, INPS, regional taxes and tax credits. Free, no ads.`,
    ogTitle: (a) => `Italy Net Salary Calculator ${a} | StipendioNetto`,
    ogDescription: (a) => `Gross to net in 3 seconds, with Italian ${a} income tax (IRPEF), INPS and regional surcharges.`,
    ogImageAlt: (a) => `StipendioNetto: Italy net salary calculator ${a}`,
    appName: (a) => `Italy Net Salary Calculator ${a}`,
    appDescription: (a) =>
      `Net salary calculator for employees in Italy (${a}): from gross annual salary (RAL) to monthly take-home pay with IRPEF, INPS, regional and municipal surcharges, tax credits and the tax wedge cut.`,
  },
  header: {
    brandAria: 'StipendioNetto, home',
    navAria: 'Sections',
    calcolatore: 'Calculator',
    nettoPerRal: 'Salary tables',
    nettoALordo: 'Net to gross',
    faq: 'FAQ',
    badge: (a) => `Italian tax ${a}`,
    lingueAria: 'Language',
  },
  hero: {
    kicker: (a) => `Italy net salary calculator ${a}`,
    h1: (
      <>
        How much do you <span className="text-neon">really</span> take home in Italy?
      </>
    ),
    sottotitolo: 'Enter your gross annual salary, get your monthly net pay. Or the other way round. No ads, no hassle.',
    avviso: 'For salaries in Italy only',
    expat: (
      <>
        Made for expats and foreigners who work in Italy or are about to: the calculation uses <span className="text-paper">Italian tax rules</span>{' '}
        for employees who are tax resident in Italy, not the rules of your home country.
      </>
    ),
    punti: ['Real-time result', 'Step-by-step breakdown', 'No data stored'],
  },
  footer: {
    descrizione: (a) =>
      `Net salary calculator ${a} for employees in Italy, based on Italian tax law. Results are estimates and do not replace your payslip or the advice of a payroll consultant (consulente del lavoro).`,
    navAria: 'Useful links',
    calcola: 'Calculate your net pay',
    tabellaRal: 'Net pay by gross salary',
    ralPerNetto: 'Gross salary for a net target (Italian)',
    classifica: 'Net pay by region',
    metodo: 'Method and sources (Italian)',
    faq: 'FAQ',
    privacy: 'Privacy policy (Italian)',
    cookie: 'Cookie policy: zero cookies',
    fattoIn: (a) => `Made in Italy · ${a}`,
    caffe: 'Buy me a coffee',
  },
  supporto: {
    titolo: 'Found this useful?',
    testo: 'This site is free and ad-free. If it saved you some time, you can buy me a coffee: it helps keep it up to date and without ads.',
    cta: 'Buy me a coffee',
  },
  app: {
    salta: 'Skip to calculator',
    calcolaEsatto: 'Calculate your exact net pay',
    calcolatoreAria: 'Calculator',
    ralDaChiedere: 'Gross salary to ask',
    nettoAlMese: 'Net per month',
  },
  form: {
    aria: 'Italy net salary calculator',
    tipoCalcoloAria: 'Calculation type',
    lordoNetto: 'Gross → Net',
    nettoLordo: 'Net → Gross',
    ralLabel: 'Your gross salary (RAL)',
    ralHint: 'Gross annual salary',
    nettoLabel: 'Net pay you want per month',
    nettoHint: "We'll tell you the gross to ask for",
    annoLabel: 'Year',
    annoHint: 'Tax rules',
    annoNota2027: (definitiva) => 'In 2027 the 33% IRPEF bracket runs up to €55,000 (it was €50,000).' + (definitiva ? '' : ' The bill has passed the Chamber of Deputies and awaits the final Senate vote.') + ' The 2027 INPS threshold and local surcharges are not published yet, so we use the 2026 ones.',
    mensilitaLabel: 'Monthly payments',
    mensilitaHint: 'Payslips per year (13th, 14th month)',
    regioneLabel: 'Where you live',
    contrattoLabel: 'Contract',
    contrattoAria: 'Contract type',
    indeterminato: 'Permanent',
    determinato: 'Fixed-term',
    avanzate: 'Family, apprenticeship and other details',
    apprendista: 'Apprenticeship',
    apprendistaHint: 'INPS contributions reduced to 5.84%',
    coniuge: 'Dependent spouse',
    coniugeHint: "Spouse's annual income below €2,840.51",
    figli: 'Dependent children (aged 21-29)',
    figliAl: 'Children dependent at',
    quotaFigliAria: 'Share of dependent children',
    notaFigli: 'Children under 21 give no tax credit on the payslip: they are covered by the INPS universal child allowance (assegno unico).',
    altriFamiliari: 'Other dependent relatives',
    trattamento: 'Trattamento integrativo',
    trattamentoHint: 'Former €100/month bonus, for incomes up to €28,000',
    giorni: 'Days worked',
    comunale: 'Municipal tax',
    welfare: 'Welfare / benefits',
    welfareHint: '€/year',
    ccnl: 'Collective agreement (CCNL)',
    ccnlHint: 'Optional: sets the number of monthly payments in your contract',
    ccnlOpzioni: {
      no: 'Not specified',
      commercio: 'Retail and services (commercio)',
      metalmeccanico: 'Engineering and metalworking industry',
      bancario: 'Banking (ABI)',
      alimentare: 'Food industry',
      assicurazioni: 'Insurance (ANIA)',
      chimico: 'Chemicals and pharmaceuticals',
      elettrico: 'Electricity sector',
      farmacie: 'Private pharmacies',
      gasAcqua: 'Gas and water utilities',
      gommaPlastica: 'Rubber and plastics',
      grafica: 'Printing and publishing',
      logistica: 'Logistics and freight transport',
      multiservizi: 'Cleaning and multi-services',
      pubblico: 'Public sector',
      sanitaPrivata: 'Private healthcare (AIOP, non-medical staff)',
      studi: 'Professional offices',
      telecomunicazioni: 'Telecommunications',
      tessile: 'Textiles and clothing',
      turismo: 'Tourism, hotels and restaurants',
      vigilanza: 'Private security',
      altro: 'Other agreement',
    },
    ccnlNota: (m) =>
      (m === 14 ? 'Your agreement has 14 monthly payments: the 14th usually arrives in June or July.' : m === 13 ? 'Your agreement has 13 monthly payments: the 13th arrives in December.' : 'Check your payslip or contract for the number of monthly payments and pick it above.') +
      ' Your yearly net pay stays the same, only each payslip changes. Grade minimums and the sector pension fund are not included in the estimate.',
    rientro: 'Impatriati regime (moved to Italy)',
    rientroHint: 'Did you move your tax residence to Italy from abroad?',
    rientroOpzioni: {
      no: 'No, ordinary rules',
      nuovo: 'Moved in 2024 or later · 50% taxed',
      nuovoFigli: 'Since 2024 with a minor child · 40% taxed',
      previgente: 'Moved by 2023 · 30% taxed (10% in the South)',
      previgenteProroga: 'Moved by 2023, extension years 6-10 · 50% taxed',
      previgenteProroga3: 'Extension with 3+ minor children · 10% taxed',
    },
    rientroNota: (pct, nuovo) =>
      nuovo
        ? `IRPEF and surcharges only on ${pct}% of your employment income (up to €600,000), for 5 years. INPS contributions stay in full. You need: 3 years of tax residence abroad (6-7 if you stay with the same employer or group), a commitment to stay 4 years, and a high qualification.`
        : `IRPEF and surcharges only on ${pct}% of your employment income. INPS contributions stay in full. This is the old regime: it only applies if you moved by the end of 2023.`,
    diminuisci: (x) => `Decrease ${x}`,
    aumenta: (x) => `Increase ${x}`,
  },
  risultato: {
    aria: 'Result',
    titoloNetto: 'Your net pay per month',
    titoloRal: 'Gross salary to ask for',
    sottoRal: (netto, m) => (
      <>
        gross per year to get <span className="font-semibold">{netto}</span> net × {m} payments
      </>
    ),
    sottoNetto: (annuo, m) => (
      <>
        over {m} payments · <span className="font-semibold">{annuo}</span> net per year
      </>
    ),
    consiglio: (ral) => `In the interview, round up: negotiate on ${ral}`,
    tiResta: 'You keep',
    delLordo: (p) => `${p} of gross`,
    ral: 'Gross salary (RAL)',
    inps: 'INPS social security',
    irpef: 'IRPEF income tax (after credits)',
    addizionali: 'Regional and municipal surcharges',
    bonus: 'Tax wedge bonus and trattamento integrativo',
    welfare: 'Welfare / benefits',
    condividiTestoRal: (netto, ral) => `To take home ${netto} net per month in Italy you need a gross salary of ${ral}. Calculate yours:`,
    condividiTestoNetto: (ral, netto, m) => `A gross salary of ${ral} in Italy means ${netto} net per month (${m} payments). Calculate yours:`,
    condividi: 'Share',
    copiato: 'Link copied',
    dettaglio: 'Breakdown ↓',
    disclaimer: (a) => `Estimate for employees tax resident in Italy, using ${a} Italian tax rules. Your actual net pay depends on your collective agreement (CCNL), other income and year-end adjustments.`,
  },
  dettaglio: {
    titolo: 'Where your money goes',
    sottotitolo: 'Every euro of your gross salary, explained in plain English.',
    tabsAria: 'Breakdown type',
    grafico: 'Chart',
    passoPasso: 'Step by step',
    ciambellaAria: 'Breakdown of gross salary',
    restaATe: 'yours to keep',
    nettoPerTe: 'Net for you',
    inps: 'INPS contributions',
    irpef: 'IRPEF income tax',
    addizionali: 'Surcharges',
    alMese: '/month',
    ral: 'Gross annual salary (RAL)',
    inpsCarico: 'Your INPS social security contributions',
    inpsNota: (aliquota, soglia) => `${aliquota} of gross${soglia ? ' + 1% above ' + soglia : ''}`,
    imponibile: 'Taxable income',
    quotaRientro: 'Impatriati tax-exempt share',
    quotaRientroNota: (pct) => `Only ${pct}% of employment income is taxed`,
    imponibileIrpef: 'Taxable income for IRPEF',
    irpefLorda: 'Gross IRPEF',
    irpefLordaNota: (limite) => `23% up to €28,000 · 33% up to €${limite} · 43% above`,
    detrazioneLavoro: 'Employee tax credit',
    detrazioniFamiliari: 'Credits for dependent family',
    detrazioneCuneo: 'Tax wedge credit',
    detrazioneCuneoNota: 'For incomes between €20,000 and €40,000',
    irpefNetta: 'Net IRPEF',
    irpefNettaNota: 'Gross IRPEF minus credits (minimum zero)',
    addRegionale: (r) => `Regional surcharge, ${r}`,
    addComunale: 'Municipal surcharge',
    addComunaleNota: (p) => `${p} of taxable income`,
    trattamento: 'Trattamento integrativo',
    trattamentoNota: 'Former €100 bonus',
    sommaEsente: 'Tax wedge tax-free amount',
    sommaEsenteNota: 'For incomes up to €20,000, not taxed',
    welfare: 'Welfare / fringe benefits',
    nettoAnnuo: 'Net per year',
    nettoMensile: (m) => `Net per month (÷ ${m})`,
    sottoSoglia: "You're below the tax threshold: no IRPEF and no surcharges",
  },
  vibe: {
    titolo: 'Your salary in real life',
    sottotitolo: 'Your net pay translated into things everyone gets.',
    oraria: 'Net hourly pay',
    oreNota: (ore) => `over about ${ore} hours worked per year`,
    giornaliera: 'Every working day',
    giorniNota: (g) => `over ${g} working days`,
    freedom: 'Your Tax Freedom Day',
    freedomNota: "until that day you're working to pay taxes and contributions",
    permetti: (netto, m) => (
      <>
        With <span className="font-semibold text-paper">{netto}</span> a month ({m} payments) you can afford…
      </>
    ),
    equivalenti: ['espressos at the bar', 'spritzes', 'margherita pizzas', 'months of streaming'],
    notaPrezzi: 'Average Italian prices, roughly. Yes, we know: rent eats half of it.',
  },
  tabella: {
    titolo: (a) => `Italy net salary table ${a} by gross salary`,
    sottotitolo: (r, m, c) =>
      `${r}, ${m} payments, ${c.toLowerCase()} contract. Tap a row to load it into the calculator, or open the detail page with the comparison across regions.`,
    caption: 'Monthly and annual net pay for gross salaries from €15,000 to €100,000',
    ral: 'Gross (RAL)',
    nettoMese: 'Net per month',
    nettoAnno: 'Net per year',
    tiResta: 'You keep',
    dettaglio: 'Details',
    calcolaCon: (ral) => `Calculate with gross salary ${ral}`,
    linkDettaglio: 'Details →',
  },
  popolari: {
    titolo: 'Most common searches',
    nota: 'The net-to-gross pages are in Italian: the figures are the same as the calculator.',
    nettoPerRal: 'Monthly net by gross salary',
    ralPerNetto: 'Gross salary for a monthly net',
    kLordi: (k) => `${k}k gross`,
    netti: (n) => `${n} net`,
    tutte: 'All →',
    tutti: 'All →',
  },
  faq: {
    titolo: 'Frequently asked questions',
    lista: () => [
      {
        domanda: 'Does this calculator work for foreigners and expats working in Italy?',
        risposta:
          'Yes. It applies the Italian tax rules for 2027 to an employee who is tax resident in Italy, whatever their nationality. It does not calculate taxes for other countries. If you are not tax resident in Italy, or you are posted here by a foreign employer, your situation may differ: check it with a payroll consultant or a tax adviser.',
      },
      {
        domanda: 'What is RAL and how is it different from net pay?',
        risposta:
          'RAL (retribuzione annua lorda) is the gross annual salary written in Italian job offers and contracts. Net pay (netto) is what actually reaches your bank account after INPS social security contributions, IRPEF income tax and regional and municipal surcharges, plus any bonuses paid through the payslip.',
      },
      {
        domanda: 'How is net salary calculated in Italy?',
        risposta:
          'From the gross salary you subtract the employee INPS contributions (9.19%) to get taxable income. IRPEF is calculated on that by brackets, minus the employee tax credit, credits for dependent family and the tax wedge credit. Then the regional and municipal surcharges are subtracted and any bonuses (trattamento integrativo and the tax wedge tax-free amount) are added. The result is the annual net, which is divided by the number of monthly payments.',
      },
      {
        domanda: 'What are the Italian income tax (IRPEF) brackets in 2027?',
        risposta:
          'In 2027 IRPEF has three brackets: 23% up to €28,000, 33% from €28,000 to €55,000 and 43% above €55,000. The 2027 Budget Law raised the limit of the second bracket, which was €50,000 in 2026. The change applies to 2027 only.',
      },
      {
        domanda: 'How much net per month on €30,000, €40,000 or €50,000 gross in Italy?',
        risposta: `With 13 monthly payments, a permanent contract, residence in Lombardy (Milan area) and a 0.8% municipal surcharge, the estimated monthly net is about ${netto(30_000)} on €30,000 gross, ${netto(40_000)} on €40,000 and ${netto(50_000)} on €50,000. It changes with region, number of payments and dependents: use the calculator for your case.`,
      },
      {
        domanda: 'Why 13 or 14 monthly payments?',
        risposta:
          'Most Italian employees receive a 13th month salary (tredicesima) in December, and some collective agreements, such as commerce and tourism, add a 14th (quattordicesima), usually in June or July. For the same gross salary the annual net is the same: with 14 payments each regular payslip is just lower.',
      },
      {
        domanda: 'Is the impatriati regime (tax break for people moving to Italy) included?',
        risposta: `Yes: open "Family, apprenticeship and other details" and choose your case under "Impatriati regime". If you moved your tax residence to Italy in 2024 or later (Legislative Decree 209/2023, art. 5), only 50% of your employment income is taxed, or 40% if you moved with a minor child or one is born or adopted during the regime, up to €600,000 a year and for 5 years. Requirements: no Italian tax residence in the previous 3 years (6 or 7 if you keep working for the same employer or group), a commitment to stay 4 years, work mainly in Italy and a high qualification. INPS contributions are paid on the full salary; IRPEF, regional and municipal surcharges are calculated on the reduced income. Example: with a gross salary of €60,000 in Lombardy, 13 payments, the net goes from about ${nettoRc(60_000)} to ${nettoRc(60_000, 'nuovo')} a month. At very low incomes the reduced gross IRPEF can cost you the trattamento integrativo bonus, so the regime really pays off from about €15,000-20,000. If you moved by 2023 the old regime (Legislative Decree 147/2015) still applies with its own percentages, also available in the calculator.`,
      },
      {
        domanda: 'Which region should I choose?',
        risposta:
          "The region (and the city) where you are resident on 1 January, which sets the regional and municipal surcharges. The regional surcharge ranges from 1.23% to 3.63% of taxable income in the 2026 tables, the latest published; the municipal one is at most 0.8% (0.9% in Rome). If you move during the year, the region of residence on 1 January applies.",
      },
      {
        domanda: 'How accurate is the result?',
        risposta:
          'It is a reliable estimate for an employee with a single income, based on the 2027 tax rules. The 2027 INPS threshold and surcharges are not published yet, so for now we use the 2026 ones. Your real payslip can differ by a few tens of euros because of your collective agreement (CCNL), year-end adjustments (conguaglio), surcharges withheld for the previous year and other income or deductible expenses.',
      },
    ],
  },
  glossario: {
    titolo: 'Italian payslip glossary',
    sottotitolo: 'The Italian words you will find in job offers and on your busta paga (payslip).',
    voci: [
      { termine: 'RAL', spiegazione: 'Retribuzione annua lorda: gross annual salary, the figure in job offers.' },
      { termine: 'Netto in busta', spiegazione: 'Net pay: what you actually receive on your bank account each month.' },
      { termine: 'Tredicesima / quattordicesima', spiegazione: '13th and 14th month salary, paid in December and (if your contract has it) in summer.' },
      { termine: 'IRPEF', spiegazione: 'Italian national income tax, progressive in three brackets (23%, 33%, 43%).' },
      { termine: 'INPS', spiegazione: 'The national social security institute: employees pay 9.19% of gross for pensions and benefits.' },
      { termine: 'Addizionali', spiegazione: 'Regional and municipal surcharges on income tax, set by where you live.' },
      { termine: 'Detrazioni', spiegazione: 'Tax credits that reduce IRPEF: for employees, dependent family and the tax wedge cut.' },
      { termine: 'CCNL', spiegazione: 'National collective agreement for your sector: sets minimum pay, number of payments and allowances.' },
      { termine: 'Conguaglio', spiegazione: 'Year-end tax adjustment on the payslip, usually in December or when you leave a job.' },
      { termine: 'Codice fiscale', spiegazione: 'Italian tax code: you need it to be hired and paid.' },
    ],
  },
}
