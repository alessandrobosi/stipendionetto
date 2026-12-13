/**
 * FAQ: usate sia nella pagina sia nei dati strutturati FAQPage (iniettati nell'HTML in build).
 * Le cifre di esempio sono calcolate dal motore, così restano sempre coerenti col calcolatore.
 */
import { DEFAULT_INPUT, calcolaStipendio } from '../lib/stipendio'
import { formatEuro } from '../lib/format'

export interface Faq {
  domanda: string
  risposta: string
}

const netto = (ral: number) => formatEuro(calcolaStipendio({ ...DEFAULT_INPUT, ral }).nettoMensile)

export const FAQ: Faq[] = [
  {
    domanda: 'Come si calcola lo stipendio netto partendo dalla RAL?',
    risposta:
      'Dalla RAL (retribuzione annua lorda) si tolgono i contributi INPS a carico del lavoratore (9,19%) e si ottiene l\'imponibile fiscale. Su questo si calcola l\'IRPEF per scaglioni, a cui si sottraggono le detrazioni per lavoro dipendente, per familiari a carico e la detrazione del cuneo fiscale. Poi si tolgono le addizionali regionale e comunale e si aggiungono eventuali bonus (trattamento integrativo e somma esente del cuneo). Il risultato è il netto annuo, che si divide per il numero di mensilità.',
  },
  {
    domanda: 'Quali sono gli scaglioni IRPEF 2026?',
    risposta:
      'Nel 2026 l\'IRPEF ha tre scaglioni: 23% fino a 28.000 euro, 33% da 28.000 a 50.000 euro e 43% oltre 50.000 euro. La Legge di Bilancio 2026 ha abbassato l\'aliquota del secondo scaglione dal 35% al 33%.',
  },
  {
    domanda: 'Quanto prendo netto al mese con 25.000, 30.000 o 35.000 euro lordi?',
    risposta: `Con 13 mensilità, contratto a tempo indeterminato, residenza in Lombardia e addizionale comunale allo 0,8%, il netto mensile stimato è di circa ${netto(25_000)} con una RAL di 25.000 euro, ${netto(30_000)} con 30.000 euro e ${netto(35_000)} con 35.000 euro. Cambiando regione, mensilità o familiari a carico il valore cambia: usa il calcolatore per il tuo caso.`,
  },
  {
    domanda: 'Come funziona il cuneo fiscale nel 2026?',
    risposta:
      'Per i dipendenti con reddito fino a 20.000 euro c\'è una somma non tassata pari al 7,1% (fino a 8.500 euro), al 5,3% (fino a 15.000 euro) o al 4,8% (fino a 20.000 euro) del reddito di lavoro. Tra 20.000 e 32.000 euro spetta invece una detrazione IRPEF aggiuntiva di 1.000 euro, che scende gradualmente fino ad azzerarsi a 40.000 euro.',
  },
  {
    domanda: 'Cos\'è il trattamento integrativo (ex bonus Renzi da 100 euro)?',
    risposta:
      'È un importo fino a 1.200 euro l\'anno (100 euro al mese) pagato in busta paga. Spetta pieno a chi ha un reddito fino a 15.000 euro e paga almeno un po\' di IRPEF; tra 15.000 e 28.000 euro spetta solo se le detrazioni superano l\'imposta lorda, e in quel caso può essere parziale.',
  },
  {
    domanda: 'Meglio 13 o 14 mensilità?',
    risposta:
      'A parità di RAL il netto annuo è lo stesso: cambia solo come viene diviso. Con 14 mensilità ogni busta paga è più bassa, ma ricevi due mensilità extra (di solito a giugno o luglio e a dicembre).',
  },
  {
    domanda: 'Perché i figli sotto i 21 anni non danno detrazioni in busta paga?',
    risposta:
      'Dal 2022 le detrazioni per i figli sotto i 21 anni sono state sostituite dall\'assegno unico universale, che si chiede all\'INPS ed è pagato a parte. In busta paga restano le detrazioni per i figli a carico dai 21 ai 29 anni, oltre a quelle per coniuge e altri familiari a carico.',
  },
  {
    domanda: 'Quanto pesano le addizionali regionali e comunali?',
    risposta:
      'L\'addizionale regionale nel 2026 va dall\'1,23% al 3,63% dell\'imponibile, a seconda della regione e del reddito, e alcune regioni (come Trento e Valle d\'Aosta) esentano i redditi bassi. Quella comunale arriva al massimo allo 0,8% (0,9% a Roma). Non si pagano se, dopo le detrazioni, l\'IRPEF dovuta è zero.',
  },
  {
    domanda: 'Che RAL devo chiedere per avere un certo netto al mese?',
    risposta:
      'Usa la modalità "Netto → Lordo" del calcolatore: inserisci il netto mensile che vuoi e il numero di mensilità, e ti diciamo la RAL corrispondente. Al colloquio conviene arrotondarla per eccesso.',
  },
  {
    domanda: 'Il calcolo dello stipendio netto è preciso?',
    risposta:
      'È una stima affidabile per un lavoratore dipendente con un solo reddito, basata sulle regole fiscali 2026. La busta paga reale può differire di qualche decina di euro per via del contratto collettivo, dei conguagli, delle addizionali trattenute sull\'anno precedente e di altri redditi o spese detraibili.',
  },
]
