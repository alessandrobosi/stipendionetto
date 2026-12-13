import { createContext, useContext } from 'react'
import { de } from './de'
import { en } from './en'
import { es } from './es'
import { it, type Testi } from './it'
import type { Lingua } from './lingue'

export type { Testi }
export const TESTI: Record<Lingua, Testi> = { it, en, es, de }

export const LinguaContext = createContext<Lingua>('it')

export const useLingua = () => useContext(LinguaContext)
export const useT = (): Testi => TESTI[useContext(LinguaContext)]
