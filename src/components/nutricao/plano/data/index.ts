import type { Dieta, Plano } from '../types'
import { PLANO_2026_10 } from './2026-10'
import { PLANO_2026_12 } from './2026-12'

export const PLANOS: Plano[] = [PLANO_2026_12, PLANO_2026_10]

export const PLANO = PLANOS[0]

export const DIETA_PADRAO = PLANO.dietas[0]

export const dietaDoDia = (plano: Plano, dia = new Date().getDay()): Dieta =>
  plano.dietas.find((dieta) => dieta.dias.includes(dia)) ?? plano.dietas[0]
