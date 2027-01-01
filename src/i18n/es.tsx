import { DEFAULT_INPUT, calcolaStipendio } from '../lib/stipendio'
import { formatEuro } from '../lib/format'
import type { Testi } from './it'
import type { RegimeRientro } from '../lib/rientro'

const netto = (ral: number) => formatEuro(calcolaStipendio({ ...DEFAULT_INPUT, ral }).nettoMensile)
const nettoRc = (ral: number, rientro: RegimeRientro = 'no') =>
  formatEuro(calcolaStipendio({ ...DEFAULT_INPUT, ral, rientro }).nettoMensile)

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
    nettoPerRal: 'Tablas de sueldos',
    nettoALordo: 'De neto a bruto',
    faq: 'Preguntas',
    badge: (a) => `Fiscalidad italiana ${a}`,
    lingueAria: 'Idioma',
  },
  hero: {
    kicker: (a) => `Calculadora de sueldo neto en Italia ${a}`,
    h1: (
      <>
        ¿Cuánto cobras <span className="text-neon">de verdad</span> en Italia?
      </>
    ),
    sottotitolo: 'Pon tu salario bruto anual y te decimos el neto al mes. O al revés. Sin anuncios, sin complicaciones.',
    avviso: 'Solo para sueldos en Italia',
    expat: (
      <>
        Pensada para extranjeros y expats que trabajan en Italia o están a punto de hacerlo: el cálculo usa las{' '}
        <span className="text-paper">reglas fiscales italianas</span> para residentes fiscales en Italia, no las de tu país de origen.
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
    classifica: 'Neto por región (en italiano)',
    metodo: 'Método y fuentes (en italiano)',
    faq: 'Preguntas frecuentes',
    privacy: 'Política de privacidad (en italiano)',
    cookie: 'Política de cookies: cero cookies',
    fattoIn: (a) => `Hecho en Italia · ${a}`,
    caffe: 'Invítame a un café',
  },
  supporto: {
    titolo: '¿Te ha sido útil?',
    testo: 'Esta web es gratuita y sin publicidad. Si te ha ahorrado tiempo, puedes invitarme a un café: ayuda a mantenerla actualizada y sin anuncios.',
    cta: 'Invítame a un café',
  },
  app: {
    salta: 'Ir a la calculadora',
    calcolaEsatto: 'Calcula tu neto exacto',
    calcolatoreAria: 'Calculadora',
    ralDaChiedere: 'Bruto a pedir',
    nettoAlMese: 'Neto al mes',
  },
  form: {
    aria: 'Calculadora de sueldo neto en Italia',
    tipoCalcoloAria: 'Tipo de cálculo',
    lordoNetto: 'Bruto → Neto',
    nettoLordo: 'Neto → Bruto',
    ralLabel: 'Tu salario bruto (RAL)',
    ralHint: 'Retribución bruta anual',
    nettoLabel: 'El neto que quieres al mes',
    nettoHint: 'Te decimos el bruto que pedir',
    annoLabel: 'Año',
    annoHint: 'Reglas fiscales',
    annoNota2027: (definitiva) => 'En 2027 el tramo del 33% del IRPEF llega hasta 55.000 € (antes 50.000).' + (definitiva ? '' : ' El texto está aprobado por la Cámara de Diputados y espera el voto final del Senado.') + ' El umbral del INPS y los recargos locales de 2027 aún no están publicados: usamos los de 2026.',
    mensilitaLabel: 'Pagas al año',
    mensilitaHint: 'Nóminas al año (13.ª, 14.ª paga)',
    regioneLabel: 'Dónde vives',
    contrattoLabel: 'Contrato',
    contrattoAria: 'Tipo de contrato',
    indeterminato: 'Indefinido',
    determinato: 'Temporal',
    avanzate: 'Familia, aprendizaje y otros detalles',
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
    ccnl: 'Convenio colectivo (CCNL)',
    ccnlHint: 'Opcional: fija el número de pagas de tu contrato',
    ccnlOpzioni: {
      no: 'Sin especificar',
      commercio: 'Comercio y servicios',
      metalmeccanico: 'Industria metalmecánica',
      bancario: 'Banca (ABI)',
      alimentare: 'Industria alimentaria',
      assicurazioni: 'Seguros (ANIA)',
      chimico: 'Química y farmacéutica',
      elettrico: 'Sector eléctrico',
      farmacie: 'Farmacias privadas',
      gasAcqua: 'Gas y agua',
      gommaPlastica: 'Caucho y plástico',
      grafica: 'Artes gráficas y edición',
      logistica: 'Logística y transporte de mercancías',
      multiservizi: 'Limpieza y multiservicios',
      pubblico: 'Sector público',
      sanitaPrivata: 'Sanidad privada (AIOP, personal no médico)',
      studi: 'Despachos profesionales',
      telecomunicazioni: 'Telecomunicaciones',
      tessile: 'Textil y confección',
      turismo: 'Turismo y hostelería',
      vigilanza: 'Seguridad privada',
      altro: 'Otro convenio',
    },
    ccnlNota: (m) =>
      (m === 14 ? 'Tu convenio prevé 14 pagas: la decimocuarta suele llegar entre junio y julio.' : m === 13 ? 'Tu convenio prevé 13 pagas: la decimotercera llega en diciembre.' : 'Mira en tu nómina o contrato cuántas pagas tienes y elígelas arriba.') +
      ' El neto anual no cambia, cambia lo que cobras cada mes. Los mínimos de categoría y el fondo de pensiones del sector no se incluyen en la estimación.',
    rientro: 'Régimen de impatriados (rientro dei cervelli)',
    rientroHint: '¿Has trasladado tu residencia fiscal a Italia desde el extranjero?',
    rientroOpzioni: {
      no: 'No, reglas ordinarias',
      nuovo: 'Llegada desde 2024 · tributa el 50%',
      nuovoFigli: 'Desde 2024 con hijo menor · tributa el 40%',
      previgente: 'Llegada hasta 2023 · tributa el 30% (10% en el Sur)',
      previgenteProroga: 'Hasta 2023, prórroga años 6-10 · tributa el 50%',
      previgenteProroga3: 'Prórroga con 3+ hijos menores · tributa el 10%',
    },
    rientroNota: (pct, nuovo) =>
      nuovo
        ? `IRPEF y recargos solo sobre el ${pct}% de los ingresos del trabajo (hasta 600.000 €), durante 5 años. Las cotizaciones INPS se pagan completas. Requisitos: 3 años de residencia fiscal en el extranjero (6-7 si sigues con la misma empresa o grupo), compromiso de quedarte 4 años y alta cualificación.`
        : `IRPEF y recargos solo sobre el ${pct}% de los ingresos del trabajo. Las cotizaciones INPS se pagan completas. Es el régimen anterior: solo vale si te trasladaste antes de que acabara 2023.`,
    diminuisci: (x) => `Reducir ${x}`,
    aumenta: (x) => `Aumentar ${x}`,
  },
  risultato: {
    aria: 'Resultado',
    titoloNetto: 'Tu neto al mes',
    titoloRal: 'El bruto que debes pedir',
    sottoRal: (netto, m) => (
      <>
        brutos al año para cobrar <span className="font-semibold">{netto}</span> netos × {m} pagas
      </>
    ),
    sottoNetto: (annuo, m) => (
      <>
        en {m} pagas · <span className="font-semibold">{annuo}</span> netos al año
      </>
    ),
    consiglio: (ral) => `En la entrevista redondea hacia arriba: negocia sobre ${ral}`,
    tiResta: 'Te queda',
    delLordo: (p) => `${p} del bruto`,
    ral: 'Bruto anual (RAL)',
    inps: 'Cotizaciones INPS',
    irpef: 'IRPEF (tras deducciones)',
    addizionali: 'Recargos regional y municipal',
    bonus: 'Bono cuña fiscal y trattamento integrativo',
    welfare: 'Welfare / beneficios',
    condividiTestoRal: (netto, ral) => `Para cobrar ${netto} netos al mes en Italia necesitas un bruto de ${ral}. Calcula el tuyo:`,
    condividiTestoNetto: (ral, netto, m) => `Con un bruto de ${ral} en Italia cobras ${netto} netos al mes (${m} pagas). Calcula el tuyo:`,
    condividi: 'Compartir',
    copiato: 'Enlace copiado',
    dettaglio: 'Detalle ↓',
    disclaimer: (a) => `Estimación para trabajadores con residencia fiscal en Italia, con las reglas fiscales italianas de ${a}. El neto real depende del convenio colectivo (CCNL), de otros ingresos y de las regularizaciones.`,
  },
  dettaglio: {
    titolo: 'A dónde va tu dinero',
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
    quotaRientro: 'Parte exenta por régimen de impatriados',
    quotaRientroNota: (pct) => `Solo tributa el ${pct}% de los ingresos del trabajo`,
    imponibileIrpef: 'Base imponible del IRPEF',
    irpefLorda: 'IRPEF bruto',
    irpefLordaNota: (limite) => `23% hasta 28.000 € · 33% hasta ${limite} € · 43% por encima`,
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
    sottoSoglia: 'Estás por debajo del umbral de tributación: sin IRPEF ni recargos',
  },
  vibe: {
    titolo: 'Tu sueldo, en la práctica',
    sottotitolo: 'Tu neto traducido a cosas que todos entendemos.',
    oraria: 'Sueldo neto por hora',
    oreNota: (ore) => `sobre unas ${ore} horas trabajadas al año`,
    giornaliera: 'Cada día de trabajo',
    giorniNota: (g) => `sobre ${g} días laborables`,
    freedom: 'Tu Tax Freedom Day',
    freedomNota: 'hasta ese día trabajas para pagar impuestos y cotizaciones',
    permetti: (netto, m) => (
      <>
        Con <span className="font-semibold text-paper">{netto}</span> al mes ({m} pagas) te puedes permitir…
      </>
    ),
    equivalenti: ['cafés en el bar', 'spritz', 'pizzas margarita', 'meses de streaming'],
    notaPrezzi: 'Precios medios orientativos en Italia. Sí, ya lo sabemos: el alquiler se come la mitad.',
  },
  tabella: {
    titolo: (a) => `Tabla de sueldo neto en Italia ${a} por salario bruto`,
    sottotitolo: (r, m, c) =>
      `${r}, ${m} pagas, contrato ${c.toLowerCase()}. Toca una fila para cargarla en la calculadora o abre el detalle (en italiano) con la comparación entre regiones.`,
    caption: 'Sueldo neto mensual y anual para salarios brutos de 15.000 a 100.000 euros',
    ral: 'Bruto (RAL)',
    nettoMese: 'Neto al mes',
    nettoAnno: 'Neto al año',
    tiResta: 'Te queda',
    dettaglio: 'Detalle',
    calcolaCon: (ral) => `Calcular con un bruto de ${ral}`,
    linkDettaglio: 'Detalle →',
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
    titolo: 'Preguntas frecuentes',
    lista: () => [
      {
        domanda: '¿Sirve esta calculadora para extranjeros y expats que trabajan en Italia?',
        risposta:
          'Sí. Aplica las reglas fiscales italianas de 2027 a un trabajador por cuenta ajena con residencia fiscal en Italia, sea cual sea su nacionalidad. No calcula impuestos de otros países. Si no eres residente fiscal en Italia o te ha desplazado aquí una empresa extranjera, tu caso puede ser distinto: consúltalo con un asesor laboral o fiscal.',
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
        domanda: '¿Cuáles son los tramos del IRPEF italiano en 2027?',
        risposta:
          'En 2027 el IRPEF tiene tres tramos: 23% hasta 28.000 euros, 33% de 28.000 a 55.000 euros y 43% por encima de 55.000 euros. La Ley de Presupuestos de 2027 subió el límite del segundo tramo, que en 2026 era de 50.000 euros. El cambio vale solo para 2027.',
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
        risposta: `Sí: abre "Familia, aprendizaje y otros detalles" y elige tu caso en "Régimen de impatriados". Si trasladaste tu residencia fiscal a Italia en 2024 o después (Decreto Legislativo 209/2023, art. 5), solo tributa el 50% de los ingresos del trabajo, o el 40% si llegaste con un hijo menor o nace o adoptas uno durante el régimen, hasta 600.000 euros al año y durante 5 años. Requisitos: no haber sido residente fiscal en Italia en los 3 años anteriores (6 o 7 si sigues con la misma empresa o grupo), comprometerte a quedarte 4 años, trabajar sobre todo en Italia y tener alta cualificación. Las cotizaciones INPS se pagan sobre todo el salario; el IRPEF y los recargos regional y municipal se calculan sobre la renta reducida. Ejemplo: con 60.000 euros brutos en Lombardía y 13 pagas, el neto pasa de unos ${nettoRc(60_000)} a ${nettoRc(60_000, 'nuovo')} al mes. Con ingresos muy bajos, al reducirse el IRPEF bruto se puede perder el trattamento integrativo, así que el régimen compensa de verdad a partir de unos 15.000-20.000 euros. Si llegaste hasta 2023 se aplica el régimen anterior (Decreto Legislativo 147/2015), con sus propios porcentajes, también disponible en la calculadora.`,
      },
      {
        domanda: '¿Qué región debo elegir?',
        risposta:
          'La región (y el municipio) donde tienes la residencia a 1 de enero, que fija los recargos regional y municipal. El recargo regional va del 1,23% al 3,63% de la base imponible según las tablas de 2026, las últimas publicadas; el municipal llega como máximo al 0,8% (0,9% en Roma).',
      },
      {
        domanda: '¿Es preciso el resultado?',
        risposta:
          'Es una estimación fiable para un trabajador con un único ingreso, basada en las reglas fiscales de 2027. El umbral del INPS y los recargos de 2027 aún no están publicados y por ahora usamos los de 2026. La nómina real puede variar en algunas decenas de euros por el convenio colectivo (CCNL), las regularizaciones (conguaglio), los recargos retenidos del año anterior y otros ingresos o gastos deducibles.',
      },
    ],
  },
  glossario: {
    titolo: 'Glosario de la nómina italiana',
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
