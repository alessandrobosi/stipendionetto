/** Percorsi che dipendono dalla lingua: le pagine per RAL esistono in italiano e in inglese. */
import { PATH_INDICE_RAL, pathRal, type Pagina } from '../lib/pagine'
import { PATH_EN_INDICE_RAL, pathRalEn } from '../lib/pagineEn'
import { infoLingua, type Lingua } from './lingue'

export const pathRalPer = (l: Lingua, ral: number) => (l === 'en' ? pathRalEn(ral) : pathRal(ral))
export const indiceRalPer = (l: Lingua) => (l === 'en' ? PATH_EN_INDICE_RAL : PATH_INDICE_RAL)

/** Dove porta il selettore lingua: la stessa pagina se esiste in quella lingua, altrimenti la home */
export function pathEquivalente(pagina: Pagina, verso: Lingua): string {
  if (verso === 'it' || verso === 'en') {
    if (pagina.tipo === 'ral') return pathRalPer(verso, pagina.ral)
    if (pagina.tipo === 'indice-ral') return indiceRalPer(verso)
  }
  return infoLingua(verso).home
}
