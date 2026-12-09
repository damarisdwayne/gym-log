import type { Dieta, Plano } from '../../types'
import { PLANO_2026_10 } from '../2026-10'
import { DIETA_DOM } from '../2026-10/domingo'
import { DIETA_SAB, DIETA_SAB_CHURRASCO } from '../2026-10/sabado'
import { DIETA_SEG_SEX } from './seg-sex'

const comPdfNovo = (dieta: Dieta): Dieta => ({
  ...dieta,
  arquivo: `/fichas/nutricao/plano-alimentar-2026-12-${dieta.id}.pdf`,
  tamanho: '53 KB',
})

export const PLANO_2026_12: Plano = {
  ...PLANO_2026_10,
  id: '2026-12',
  prescritoEm: '09/12/2026',
  dietas: [
    DIETA_SEG_SEX,
    ...[DIETA_SAB, DIETA_SAB_CHURRASCO, DIETA_DOM].map(comPdfNovo),
  ],
}
