import type { SegmentedOption } from '@/components/ui/segmented'
import type { Pose } from './types'

export const NOME_POSE: Record<Pose, string> = {
  frente: 'Frente',
  ladoEsquerdo: 'Lado esq.',
  ladoDireito: 'Lado dir.',
  costas: 'Costas',
}

export const POSES: SegmentedOption<Pose>[] = (
  Object.keys(NOME_POSE) as Pose[]
).map((pose) => ({ value: pose, label: NOME_POSE[pose] }))

export const SEM_POSE = 'Sem posição'
