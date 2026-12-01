import { alongamentos, ebookAlimenteSe, fullBody, guiaCardio, isolados, mesGlow, semanal } from './builders-glow'
import type { Curso } from './types'

const ACADEMIA = { local: 'academia' } as const
const CASA = { local: 'casa' } as const
const INICIANTE = { ...ACADEMIA, nivel: 'iniciante' } as const
const INTERMEDIARIO = { ...ACADEMIA, nivel: 'intermediario' } as const
const AVANCADO = { ...ACADEMIA, nivel: 'avancado' } as const

export const CURSO_GLOW: Curso = {
  id: 'glow',
  nome: 'Glow · Isa Personal',
  descricao: 'Academia e casa · iniciante a avançado, express, full body e isolados',
  geral: [guiaCardio('252 KB'), alongamentos('421 KB'), ebookAlimenteSe('11,6 MB')],
  meses: [
    mesGlow(
      '2026-09',
      isolados('2026-09', {
        gluteos: { iniciante: '844 KB', 'intermediario-avancado': '805 KB' },
        ombros: { iniciante: '599 KB', 'intermediario-avancado': '703 KB' },
        costas: { iniciante: '797 KB', 'intermediario-avancado': '798 KB' },
      }),
    ),
    mesGlow(
      '2026-10',
      isolados('2026-10', {
        gluteos: { iniciante: '431 KB', 'intermediario-avancado': '432 KB' },
        ombros: { iniciante: '261 KB', 'intermediario-avancado': '276 KB' },
        costas: { iniciante: '417 KB', 'intermediario-avancado': '577 KB' },
      }),
    ),
    mesGlow(
      '2026-11',
      semanal('2026-11', INICIANTE, 'completo', { 3: '2,5 MB', 4: '2,8 MB', 5: '3,1 MB' }),
      fullBody('2026-11', INICIANTE, { 'corpo-todo': '957 KB', inferiores: '599 KB', superiores: '836 KB' }),
      semanal('2026-11', INTERMEDIARIO, 'completo', { 3: '2,5 MB', 4: '2,9 MB', 5: '3,3 MB', 6: '3,4 MB' }),
      semanal('2026-11', INTERMEDIARIO, 'express', { 3: '2,3 MB', 4: '2,6 MB', 5: '2,6 MB', 6: '2,7 MB' }),
      fullBody('2026-11', INTERMEDIARIO, { 'corpo-todo': '974 KB', inferiores: '612 KB', superiores: '833 KB' }),
      semanal('2026-11', AVANCADO, 'completo', { 3: '2,5 MB', 4: '2,8 MB', 5: '3,2 MB', 6: '3,2 MB' }),
      semanal('2026-11', AVANCADO, 'express', { 3: '2,3 MB', 4: '2,6 MB', 5: '2,6 MB', 6: '2,7 MB' }),
      fullBody('2026-11', AVANCADO, { 'corpo-todo': '961 KB', inferiores: '570 KB', superiores: '781 KB' }),
      semanal('2026-11', CASA, 'completo', { 3: '684 KB', 4: '936 KB', 5: '985 KB', 6: '1,1 MB' }),
      semanal('2026-11', CASA, 'express', { 3: '565 KB', 4: '698 KB', 5: '743 KB', 6: '878 KB' }),
      fullBody('2026-11', CASA, { 'corpo-todo': '229 KB', inferiores: '201 KB', superiores: '237 KB' }),
    ),
    mesGlow(
      '2026-12',
      semanal('2026-12', INICIANTE, 'completo', { 3: '2,4 MB', 4: '2,9 MB', 5: '3,3 MB' }),
      fullBody('2026-12', INICIANTE, { 'corpo-todo': '851 KB', inferiores: '1,1 MB', superiores: '950 KB' }),
      semanal('2026-12', INTERMEDIARIO, 'completo', { 3: '2,2 MB', 4: '2,8 MB', 5: '4,4 MB', 6: '4,5 MB' }),
      semanal('2026-12', INTERMEDIARIO, 'express', { 3: '1,6 MB', 4: '2,4 MB', 5: '3,9 MB', 6: '4,0 MB' }),
      fullBody('2026-12', INTERMEDIARIO, { 'corpo-todo': '594 KB', inferiores: '466 KB', superiores: '961 KB' }),
      semanal('2026-12', AVANCADO, 'completo', { 3: '2,4 MB', 4: '3,0 MB', 5: '4,6 MB', 6: '4,7 MB' }),
      semanal('2026-12', AVANCADO, 'express', { 3: '1,8 MB', 4: '2,6 MB', 5: '4,1 MB', 6: '4,2 MB' }),
      fullBody('2026-12', AVANCADO, { 'corpo-todo': '799 KB', inferiores: '466 KB', superiores: '1,1 MB' }),
      semanal('2026-12', CASA, 'completo', { 3: '689 KB', 4: '760 KB', 5: '1,0 MB', 6: '1,1 MB' }),
      semanal('2026-12', CASA, 'express', { 3: '577 KB', 4: '719 KB', 5: '906 KB', 6: '992 KB' }),
      fullBody('2026-12', CASA, { 'corpo-todo': '276 KB', inferiores: '272 KB', superiores: '256 KB' }),
    ),
  ],
}
