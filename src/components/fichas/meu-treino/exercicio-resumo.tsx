import type { DatedEntry } from '@/lib/progress'
import { SubstituicaoLinha } from './substituicao-linha'
import type { ExercicioTreino } from './types'
import { UltimaCarga } from './ultima-carga'
import { resumoExercicio, resumoMusculos } from './utils'

type ExercicioResumoProps = {
  posicao: number
  exercicio: ExercicioTreino
  grupo?: string
  ultimo?: DatedEntry
}

export const ExercicioResumo = ({ posicao, exercicio, grupo, ultimo }: ExercicioResumoProps) => {
  const musculos = resumoMusculos(exercicio)

  return (
    <>
      <span className="flex size-6 shrink-0 items-center justify-center rounded-full bg-primary/15 text-xs font-semibold text-primary">
        {posicao}
      </span>
      <span className="flex min-w-0 flex-col gap-0.5">
        {grupo && (
          <span className="text-[0.625rem] font-semibold uppercase tracking-wide text-primary">{grupo}</span>
        )}
        <span className="text-sm font-medium leading-snug">{exercicio.nome}</span>
        <span className="text-xs tabular-nums text-muted-foreground">{resumoExercicio(exercicio)}</span>
        {musculos && <span className="text-xs text-primary">{musculos}</span>}
        {ultimo && (
          <span className="text-xs tabular-nums text-muted-foreground">
            Última carga: <UltimaCarga ultimo={ultimo} />
          </span>
        )}
        {exercicio.substituicoes?.map((nome) => <SubstituicaoLinha key={nome} nome={nome} />)}
        {exercicio.obs && <span className="text-xs italic text-accent">{exercicio.obs}</span>}
      </span>
    </>
  )
}
