import { DEFAULT_INPUT, calcolaStipendio } from '../lib/stipendio'
import { formatEuro } from '../lib/format'
import type { Testi } from './it'

const netto = (ral: number) => formatEuro(calcolaStipendio({ ...DEFAULT_INPUT, ral }).nettoMensile)

export const es: Testi = {
  meta: {
    title: (a) => `Calculadora de sueldo neto en Italia ${a}: de bruto a neto | StipendioNetto`,
    description: (a) =>
      `¿Trabajas en Italia o vas a mudarte? Convierte tu salario bruto anual (RAL) en sueldo neto mensual con las reglas italianas de ${a}: IRPEF, INPS, recargos regionales y deducciones. Gratis y sin anuncios.`,
    ogTitle: (a) => `Calculadora de sueldo neto en Italia ${a} | StipendioNetto`,
    ogDescription: (a) => `De bruto a neto en 3 segundos, con el IRPEF italiano de ${a}, INPS y recargos regionales.`,
    ogImageAlt: (a) => `StipendioNetto: calculadora de sueldo neto en Italia ${a}`,
    appName: (a) => `Calculadora de sueldo neto en Italia ${a}`,
    appDescription: (a) =>
      `Calculadora del sueldo neto para trabajadores por cuenta ajena en Italia (${a}): del salario bruto anual (RAL) al neto mensual con IRPEF, INPS, recargos regionales y municipales, deducciones y reducción de la cuña fiscal.`,
  },
  header: {
    brandAria: 'StipendioNetto, inicio',
    navAria: 'Secciones',
    calcolatore: 'Calculadora',
    nettoPerRal: 'Tablas de sueldos 🇮🇹',
    nettoALordo: 'De neto a bruto 🇮🇹',
    faq: 'Preguntas',
    badge: (a) => `Fiscalidad italiana ${a} ✨`,
    lingueAria: 'Idioma',
  },
  hero: {
    kicker: (a) => `Calculadora de sueldo neto en Italia ${a}`,
    h1: (
      <>
        ¿Cuánto cobras <span className="text-neon">de verdad</span> en Italia? 💸
      </>
    ),
    sottotitolo: 'Pon tu salario bruto anual y te decimos el neto al mes. O al revés. Sin anuncios, sin complicaciones.',
    avviso: '🇮🇹 Solo para sueldos en Italia',
    expat: (
      <>
        Pensada para extranjeros y expats que trabajan en Italia o están a punto de hacerlo: el cálculo usa las{' '}
        <span className="text-white">reglas fiscales italianas</span> para residentes fiscales en Italia, no las de tu país de origen.
      </>
    ),
    punti: ['Resultado en tiempo real', 'Cálculo explicado paso a paso', 'No guardamos tus datos'],
  },
  footer: {
    descrizione: (a) =>
      `Calculadora del sueldo neto ${a} para trabajadores por cuenta ajena en Italia, según la normativa fiscal italiana. Los resultados son estimaciones y no sustituyen tu nómina ni el consejo de un asesor laboral (consulente del lavoro).`,
    navAria: 'Enlaces útiles',
    calcola: 'Calcula tu neto',
    tabellaRal: 'Neto por salario bruto (en italiano)',
    ralPerNetto: 'Bruto necesario para un neto (en italiano)',
    faq: 'Preguntas frecuentes',
    privacy: 'Política de privacidad (en italiano)',
    cookie: 'Política de cookies: cero cookies 🍪🚫',
    fattoIn: (a) => `Hecho en Italia 🇮🇹 · ${a}`,
    caffe: 'Invítame a un café ☕',
  },
  supporto: {
    titolo: '¿Te ha sido útil?',
    testo: 'Esta web es gratuita y sin publicidad. Si te ha ahorrado tiempo, puedes invitarme a un café: ayuda a mantenerla actualizada y sin anuncios.',
    cta: 'Invítame a un café',
  },
  app: {
    salta: 'Ir a la calculadora',
    calcolaEsatto: 'Calcula tu neto exacto 🧮',
    calcolatoreAria: 'Calculadora',
    ralDaChiedere: 'Bruto a pedir',
    nettoAlMese: 'Neto al mes',
  },
  form: {
    aria: 'Calculadora de sueldo neto en Italia',
    tipoCalcoloAria: 'Tipo de cálculo',
    lordoNetto: 'Bruto → Neto',
    nettoLordo: 'Neto → Bruto',
    ralLabel: 'Tu salario bruto (RAL) 💼',
    ralHint: 'Retribución bruta anual',
    nettoLabel: 'El neto que quieres al mes 🎯',
    nettoHint: 'Te decimos el bruto que pedir',
    mensilitaLabel: 'Pagas al año',
    mensilitaHint: 'Nóminas al año (13.ª, 14.ª paga)',
    regioneLabel: 'Dónde vives 📍',
    contrattoLabel: 'Contrato',
    contrattoAria: 'Tipo de contrato',
    indeterminato: 'Indefinido',
    determinato: 'Temporal',
    avanzate: '⚙️ Familia, aprendizaje y otros detalles',
    apprendista: 'Contrato de aprendizaje',
    apprendistaHint: 'Cotizaciones INPS reducidas al 5,84%',
    coniuge: 'Cónyuge a cargo',
    coniugeHint: 'Ingresos anuales del cónyuge inferiores a 2840,51 €',
    figli: 'Hijos a cargo (21-29 años)',
    figliAl: 'Hijos a cargo al',
    quotaFigliAria: 'Porcentaje de hijos a cargo',
    notaFigli: 'Los hijos menores de 21 años no dan deducciones en nómina: los cubre el subsidio único del INPS (assegno unico).',
    altriFamiliari: 'Otros familiares a cargo',
    trattamento: 'Trattamento integrativo',
    trattamentoHint: 'El antiguo bono de 100 € al mes, para ingresos de hasta 28.000 €',
    giorni: 'Días trabajados',
    comunale: 'Recargo municipal',
    welfare: 'Welfare / beneficios',
    welfareHint: '€/año',
    diminuisci: (x) => `Reducir ${x}`,
    aumenta: (x) => `Aumentar ${x}`,
  },
  risultato: {
    aria: 'Resultado',
    titoloNetto: 'Tu neto al mes',
    titoloRal: 'El bruto que debes pedir 🎯',
    sottoRal: (netto, m) => (
      <>
        brutos al año para cobrar <span className="text-white">{netto}</span> netos × {m} pagas
      </>
    ),
    sottoNetto: (annuo, m) => (
      <>
        en {m} pagas · <span className="text-white">{annuo}</span> netos al año
      </>
    ),
    consiglio: (ral) => `💡 En la entrevista redondea hacia arriba: negocia sobre ${ral}`,
    tiResta: 'Te queda',
    delLordo: (p) => `${p} del bruto`,
    ral: 'Bruto anual (RAL)',
    inps: 'Cotizaciones INPS',
    irpef: 'IRPEF (tras deducciones)',
    addizionali: 'Recargos regional y municipal',
    bonus: 'Bono cuña fiscal y trattamento integrativo',
    welfare: 'Welfare / beneficios',
    condividiTestoRal: (netto, ral) => `Para cobrar ${netto} netos al mes en Italia necesitas un bruto de ${ral} 👀 Calcula el tuyo:`,
    condividiTestoNetto: (ral, netto, m) => `Con un bruto de ${ral} en Italia cobras ${netto} netos al mes (${m} pagas) 💸 Calcula el tuyo:`,
    condividi: 'Compartir 🔗',
    copiato: 'Enlace copiado ✅',
    dettaglio: 'Detalle ↓',
    disclaimer:
      'Estimación para trabajadores con residencia fiscal en Italia, con las reglas fiscales italianas de 2026. El neto real depende del convenio colectivo (CCNL), de otros ingresos y de las regularizaciones.',
  },
  dettaglio: {
    titolo: 'A dónde va tu dinero 🔍',
    sottotitolo: 'Cada euro de tu salario bruto, explicado sin rodeos.',
    tabsAria: 'Tipo de detalle',
    grafico: 'Gráfico',
    passoPasso: 'Paso a paso',
    ciambellaAria: 'Reparto del salario bruto',
    restaATe: 'para ti',
    nettoPerTe: 'Neto para ti',
    inps: 'Cotizaciones INPS',
    irpef: 'IRPEF',
    addizionali: 'Recargos',
    alMese: '/mes',
    ral: 'Retribución bruta anual (RAL)',
    inpsCarico: 'Tus cotizaciones INPS',
    inpsNota: (aliquota, soglia) => `${aliquota} del bruto${soglia ? ' + 1% por encima de ' + soglia : ''}`,
    imponibile: 'Base imponible',
    irpefLorda: 'IRPEF bruto',
    irpefLordaNota: '23% hasta 28.000 € · 33% hasta 50.000 € · 43% por encima',
    detrazioneLavoro: 'Deducción por trabajo asalariado',
    detrazioniFamiliari: 'Deducciones por familiares a cargo',
    detrazioneCuneo: 'Deducción cuña fiscal',
    detrazioneCuneoNota: 'Para ingresos entre 20.000 y 40.000 €',
    irpefNetta: 'IRPEF neto',
    irpefNettaNota: 'IRPEF bruto menos deducciones (mínimo cero)',
    addRegionale: (r) => `Recargo regional ${r}`,
    addComunale: 'Recargo municipal',
    addComunaleNota: (p) => `${p} de la base imponible`,
    trattamento: 'Trattamento integrativo',
    trattamentoNota: 'Antiguo bono de 100 €',
    sommaEsente: 'Importe exento cuña fiscal',
    sommaEsenteNota: 'Para ingresos de hasta 20.000 €, no tributa',
    welfare: 'Welfare / retribución en especie',
    nettoAnnuo: 'Neto anual',
    nettoMensile: (m) => `Neto mensual (÷ ${m})`,
    sottoSoglia: 'Estás por debajo del umbral de tributación: sin IRPEF ni recargos 🙌',
  },
  vibe: {
    titolo: 'Vibe check de tu sueldo ✨',
    sottotitolo: 'Tu neto traducido a cosas que todos entendemos.',
    oraria: 'Sueldo neto por hora ⏱️',
    oreNota: (ore) => `sobre unas ${ore} horas trabajadas al año`,
    giornaliera: 'Cada día de trabajo 📅',
    giorniNota: (g) => `sobre ${g} días laborables`,
    freedom: 'Tu Tax Freedom Day 🗓️',
    freedomNota: 'hasta ese día trabajas para pagar impuestos y cotizaciones',
    permetti: (netto, m) => (
      <>
        Con <span className="font-semibold text-white">{netto}</span> al mes ({m} pagas) te puedes permitir…
      </>
    ),
    equivalenti: ['cafés en el bar', 'spritz', 'pizzas margarita', 'meses de streaming'],
    notaPrezzi: 'Precios medios orientativos en Italia. Sí, ya lo sabemos: el alquiler se come la mitad 🫠',
  },
  tabella: {
    titolo: (a) => `Tabla de sueldo neto en Italia ${a} por salario bruto 📊`,
    sottotitolo: (r, m, c) =>
      `${r}, ${m} pagas, contrato ${c.toLowerCase()}. Toca una fila para cargarla en la calculadora o abre el detalle (en italiano) con la comparación entre regiones.`,
    caption: 'Sueldo neto mensual y anual para salarios brutos de 15.000 a 100.000 euros',
    ral: 'Bruto (RAL)',
    nettoMese: 'Neto al mes',
    nettoAnno: 'Neto al año',
    tiResta: 'Te queda',
    dettaglio: 'Detalle',
    calcolaCon: (ral) => `Calcular con un bruto de ${ral}`,
    linkDettaglio: 'Detalle 🇮🇹 →',
  },
  popolari: {
    titolo: 'Las búsquedas más comunes',
    nota: 'Estas páginas de detalle están en italiano: las cifras son las mismas que las de la calculadora.',
    nettoPerRal: 'Neto mensual por salario bruto',
    ralPerNetto: 'Bruto necesario para un neto mensual',
    kLordi: (k) => `${k}k brutos`,
    netti: (n) => `${n} netos`,
    tutte: 'Todas →',
    tutti: 'Todos →',
  },
  faq: {
    titolo: 'Preguntas frecuentes 🤔',
    lista: () => [
      {
        domanda: '¿Sirve esta calculadora para extranjeros y expats que trabajan en Italia?',
        risposta:
          'Sí. Aplica las reglas fiscales italianas de 2026 a un trabajador por cuenta ajena con residencia fiscal en Italia, sea cual sea su nacionalidad. No calcula impuestos de otros países. Si no eres residente fiscal en Italia o te ha desplazado aquí una empresa extranjera, tu caso puede ser distinto: consúltalo con un asesor laboral o fiscal.',
      },
      {
        domanda: '¿Qué es la RAL y en qué se diferencia del neto?',
        risposta:
          'La RAL (retribuzione annua lorda) es el salario bruto anual que aparece en las ofertas de trabajo y los contratos italianos. El neto es lo que llega de verdad a tu cuenta después de las cotizaciones INPS, el impuesto sobre la renta IRPEF y los recargos regional y municipal, más los posibles bonos pagados en nómina.',
      },
      {
        domanda: '¿Cómo se calcula el sueldo neto en Italia?',
        risposta:
          'Al salario bruto se le restan las cotizaciones INPS del trabajador (9,19%) y se obtiene la base imponible. Sobre ella se calcula el IRPEF por tramos, al que se restan la deducción por trabajo asalariado, las deducciones por familiares a cargo y la deducción de la cuña fiscal. Después se restan los recargos regional y municipal y se suman los posibles bonos (trattamento integrativo e importe exento de la cuña fiscal). El resultado es el neto anual, que se divide entre el número de pagas.',
      },
      {
        domanda: '¿Cuáles son los tramos del IRPEF italiano en 2026?',
        risposta:
          'En 2026 el IRPEF tiene tres tramos: 23% hasta 28.000 euros, 33% de 28.000 a 50.000 euros y 43% por encima de 50.000 euros. La Ley de Presupuestos de 2026 bajó el segundo tramo del 35% al 33%.',
      },
      {
        domanda: '¿Cuánto se cobra neto al mes con 30.000, 40.000 o 50.000 euros brutos en Italia?',
        risposta: `Con 13 pagas, contrato indefinido, residencia en Lombardía (zona de Milán) y recargo municipal del 0,8%, el neto mensual estimado es de unos ${netto(30_000)} con 30.000 euros brutos, ${netto(40_000)} con 40.000 euros y ${netto(50_000)} con 50.000 euros. Cambia según la región, el número de pagas y los familiares a cargo: usa la calculadora para tu caso.`,
      },
      {
        domanda: '¿Por qué 13 o 14 pagas?',
        risposta:
          'Casi todos los trabajadores en Italia cobran una 13.ª paga (tredicesima) en diciembre, y algunos convenios colectivos, como comercio y turismo, añaden una 14.ª (quattordicesima), normalmente en junio o julio. Con el mismo bruto el neto anual es el mismo: con 14 pagas cada nómina normal es simplemente más baja.',
      },
      {
        domanda: '¿Incluye el régimen de impatriados (ventaja fiscal para quien se traslada a Italia)?',
        risposta:
          'No. El régimen de impatriati (Decreto Legislativo 209/2023) puede dejar exenta una parte de los ingresos del trabajo de quien traslada su residencia fiscal a Italia y cumple ciertos requisitos de residencia previa, cualificación y permanencia. La calculadora aplica las reglas ordinarias: si tienes derecho, tu neto será más alto. Pregunta a tu empresa o a un asesor fiscal.',
      },
      {
        domanda: '¿Qué región debo elegir?',
        risposta:
          'La región (y el municipio) donde tienes la residencia a 1 de enero, que fija los recargos regional y municipal. El recargo regional va del 1,23% al 3,63% de la base imponible en 2026; el municipal llega como máximo al 0,8% (0,9% en Roma).',
      },
      {
        domanda: '¿Es preciso el resultado?',
        risposta:
          'Es una estimación fiable para un trabajador con un único ingreso, basada en las reglas fiscales de 2026. La nómina real puede variar en algunas decenas de euros por el convenio colectivo (CCNL), las regularizaciones (conguaglio), los recargos retenidos del año anterior y otros ingresos o gastos deducibles.',
      },
    ],
  },
  glossario: {
    titolo: 'Glosario de la nómina italiana 📖',
    sottotitolo: 'Las palabras en italiano que encontrarás en las ofertas de trabajo y en tu busta paga (nómina).',
    voci: [
      { termine: 'RAL', spiegazione: 'Retribuzione annua lorda: salario bruto anual, la cifra de las ofertas de trabajo.' },
      { termine: 'Netto in busta', spiegazione: 'Sueldo neto: lo que recibes de verdad en tu cuenta cada mes.' },
      { termine: 'Tredicesima / quattordicesima', spiegazione: '13.ª y 14.ª paga, en diciembre y (si tu convenio la prevé) en verano.' },
      { termine: 'IRPEF', spiegazione: 'Impuesto nacional sobre la renta, progresivo en tres tramos (23%, 33%, 43%).' },
      { termine: 'INPS', spiegazione: 'Instituto nacional de la seguridad social: el trabajador paga el 9,19% del bruto.' },
      { termine: 'Addizionali', spiegazione: 'Recargos regional y municipal sobre el impuesto, según dónde vives.' },
      { termine: 'Detrazioni', spiegazione: 'Deducciones que reducen el IRPEF: por trabajo, familiares a cargo y cuña fiscal.' },
      { termine: 'CCNL', spiegazione: 'Convenio colectivo nacional de tu sector: fija salarios mínimos, número de pagas y pluses.' },
      { termine: 'Conguaglio', spiegazione: 'Regularización fiscal en nómina, normalmente en diciembre o al dejar un empleo.' },
      { termine: 'Codice fiscale', spiegazione: 'Código fiscal italiano: lo necesitas para que te contraten y te paguen.' },
    ],
  },
}
