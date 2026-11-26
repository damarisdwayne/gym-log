import { createContext, useContext } from 'react'
import { exerciseKey, type DatedEntry } from '@/lib/progress'

const UltimosRegistrosContext = createContext<Map<string, DatedEntry>>(new Map())

export const UltimosRegistrosProvider = UltimosRegistrosContext.Provider

export const useUltimoRegistro = (nome: string) => useContext(UltimosRegistrosContext).get(exerciseKey(nome))
