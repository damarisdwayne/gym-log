import type { Plano } from '../../types'
import { DIETA_DOM } from './domingo'
import { DIETA_SAB, DIETA_SAB_CHURRASCO } from './sabado'
import { DIETA_SEG_SEX } from './seg-sex'

export const PLANO_2026_10: Plano = {
  id: '2026-10',
  prescritoEm: '09/10/2026',
  nutricionista: 'Thiago Chiqueto',
  orientacoes: ['Tomar de 2 a 3 litros de água por dia'],
  dietas: [DIETA_SEG_SEX, DIETA_SAB, DIETA_SAB_CHURRASCO, DIETA_DOM],
}
