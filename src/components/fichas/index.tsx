import { CursosFichas } from './cursos-fichas'
import type { DatedEntry } from '@/lib/progress'
import { MeuTreino, UltimosRegistrosProvider, type MeuTreinoEstado } from './meu-treino'
import {
  ajusteDivisao,
  DIVISAO_PADRAO,
  DivisaoField,
  ehModelo,
  opcoesDivisao,
  paraAtivar,
  resolverModelo,
  TreinosProntos,
  useModelos,
  type Modelo,
} from './modelos'

export { FichaItem } from './ficha-item'
export { useMeuTreino } from './meu-treino'
export type { Ficha } from './types'

type FichasProps = {
  meuTreino: MeuTreinoEstado
  exerciseNames: string[]
  ultimosRegistros: Map<string, DatedEntry>
}

export const Fichas = ({ meuTreino, exerciseNames, ultimosRegistros }: FichasProps) => {
  const modelos = useModelos()

  const atual = meuTreino.atual
  const modeloAtual = modelos?.find((modelo) => ehModelo(modelo, atual?.id))
  const resolvidoAtual = modeloAtual && resolverModelo(modeloAtual, atual?.variante)
  const divisaoAtual = atual?.divisao ?? DIVISAO_PADRAO
  const opcoesAtual = resolvidoAtual && opcoesDivisao(resolvidoAtual, divisaoAtual)

  const restaurar = (modelo: Modelo, resolvido: Modelo) =>
    meuTreino.restaurarModelo(
      paraAtivar(modelo, opcoesAtual && divisaoAtual, atual?.variante),
      opcoesAtual && ajusteDivisao(resolvido, divisaoAtual),
    )

  return (
    <div className="flex flex-col gap-6">
      <UltimosRegistrosProvider value={ultimosRegistros}>
        <MeuTreino
          meuTreino={meuTreino}
          exerciseNames={exerciseNames}
          onRestaurar={modeloAtual && resolvidoAtual && (() => restaurar(modeloAtual, resolvidoAtual))}
          ajustesAtual={
            resolvidoAtual &&
            opcoesAtual && (
              <DivisaoField
                value={divisaoAtual}
                opcoes={opcoesAtual}
                onChange={(divisao) => meuTreino.definirDivisao(divisao, ajusteDivisao(resolvidoAtual, divisao))}
              />
            )
          }
        />
      </UltimosRegistrosProvider>

      <TreinosProntos
        modelos={modelos}
        atualId={atual?.id}
        divisaoAtual={atual?.divisao}
        varianteAtual={atual?.variante}
        onUsar={(modelo, divisao, variante) =>
          meuTreino.usarModelo(
            paraAtivar(modelo, divisao, variante),
            divisao && ajusteDivisao(resolverModelo(modelo, variante), divisao),
          )
        }
      />

      <CursosFichas />
    </div>
  )
}
