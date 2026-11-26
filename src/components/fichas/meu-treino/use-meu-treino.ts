import { useMemo } from 'react'
import { arrayMove } from '@dnd-kit/sortable'
import { useStoredState } from '@/hooks/use-stored-state'
import { acoesGrupos, gruposDe, type GrupoTreinos } from './grupos/estado'
import type { Divisao, ExercicioTreino, Treino } from './types'
import { copiarTreino } from './utils'

const STORAGE_KEY = 'gym-log:meu-treino:v1'
const STORAGE_KEY_ATUAL = 'gym-log:treino-atual:v1'

type EstadoMeu = {
  treinos: Treino[]
  grupos?: GrupoTreinos[]
  grupoAtivo?: string
}

const INICIAL: EstadoMeu = { treinos: [] }

export type CopiaModelo = {
  titulo: string
  treinos: Treino[]
  divisao?: Divisao
  variante?: string
}

export type ModeloAtivavel = CopiaModelo & { id: string }

type AjustarTreinos = (treinos: Treino[]) => Treino[]

const semAjuste: AjustarTreinos = (treinos) => treinos

type EstadoAtual = {
  atual?: string
  copias: Record<string, CopiaModelo>
}

const INICIAL_ATUAL: EstadoAtual = { copias: {} }

const nomesDe = (treinos: Treino[]) => treinos.flatMap((treino) => treino.exercicios.map(({ nome }) => nome))

const salvarNaLista = <T extends { id: string }>(lista: T[], item: T) =>
  lista.some((atual) => atual.id === item.id)
    ? lista.map((atual) => (atual.id === item.id ? item : atual))
    : [...lista, item]

export const useMeuTreino = () => {
  const [meu, atualizarMeu] = useStoredState(STORAGE_KEY, INICIAL)
  const [{ atual, copias }, atualizarAtual] = useStoredState(STORAGE_KEY_ATUAL, INICIAL_ATUAL)

  const grupos = gruposDe(meu.treinos, meu.grupos)
  const grupo = grupos.find(({ id }) => id === meu.grupoAtivo) ?? grupos[0]
  const copiaAtiva = atual ? copias[atual] : undefined
  const treinos = copiaAtiva?.treinos ?? grupo.treinos
  const nomesExercicios = useMemo(
    () => [
      ...gruposDe(meu.treinos, meu.grupos).flatMap((item) => nomesDe(item.treinos)),
      ...Object.values(copias).flatMap((copia) => nomesDe(copia.treinos)),
    ],
    [meu.treinos, meu.grupos, copias],
  )

  const salvarGrupos = (novos: GrupoTreinos[], grupoAtivo = grupo.id) =>
    atualizarMeu({ treinos: [], grupos: novos, grupoAtivo })

  const atualizarTreinos = (novos: Treino[]) => {
    if (!atual || !copiaAtiva)
      return salvarGrupos(grupos.map((item) => (item.id === grupo.id ? { ...item, treinos: novos } : item)))
    atualizarAtual({ copias: { ...copias, [atual]: { ...copiaAtiva, treinos: novos } } })
  }

  const alterarTreino = (id: string, alterar: (treino: Treino) => Treino) =>
    atualizarTreinos(treinos.map((treino) => (treino.id === id ? alterar(treino) : treino)))

  return {
    treinos,
    nomesExercicios,
    grupos,
    grupo,
    selecionarGrupo: (id: string) => atualizarMeu({ grupoAtivo: id }),
    ...acoesGrupos(grupos, grupo, salvarGrupos),
    atual:
      copiaAtiva && atual
        ? { id: atual, titulo: copiaAtiva.titulo, divisao: copiaAtiva.divisao, variante: copiaAtiva.variante }
        : undefined,
    usarModelo: ({ id, titulo, treinos: originais, divisao, variante }: ModeloAtivavel, ajustar = semAjuste) => {
      const salva = copias[id]
      const base = salva && salva.variante === variante ? salva.treinos : originais.map(copiarTreino)
      atualizarAtual({
        atual: id,
        copias: { ...copias, [id]: { titulo, divisao, variante, treinos: ajustar(base) } },
      })
    },
    restaurarModelo: ({ id, titulo, treinos: originais, divisao, variante }: ModeloAtivavel, ajustar = semAjuste) =>
      atualizarAtual({
        copias: { ...copias, [id]: { titulo, divisao, variante, treinos: ajustar(originais.map(copiarTreino)) } },
      }),
    definirDivisao: (divisao: Divisao, ajustar: AjustarTreinos) => {
      if (!atual || !copiaAtiva) return
      atualizarAtual({
        copias: { ...copias, [atual]: { ...copiaAtiva, divisao, treinos: ajustar(copiaAtiva.treinos) } },
      })
    },
    voltarProMeuTreino: () => atualizarAtual({ atual: undefined }),
    salvarTreino: (treino: Treino) => atualizarTreinos(salvarNaLista(treinos, treino)),
    removerTreino: (id: string) => atualizarTreinos(treinos.filter((treino) => treino.id !== id)),
    salvarGrupo: (treinoId: string, antigos: ExercicioTreino[], novos: ExercicioTreino[]) =>
      alterarTreino(treinoId, (treino) => {
        const ids = new Set(antigos.map(({ id }) => id))
        const inicio = treino.exercicios.findIndex(({ id }) => ids.has(id))
        const restantes = treino.exercicios.filter(({ id }) => !ids.has(id))
        const posicao = inicio < 0 ? restantes.length : inicio
        return { ...treino, exercicios: [...restantes.slice(0, posicao), ...novos, ...restantes.slice(posicao)] }
      }),
    removerGrupo: (treinoId: string, grupo: ExercicioTreino[]) => {
      const ids = new Set(grupo.map(({ id }) => id))
      alterarTreino(treinoId, (treino) => ({
        ...treino,
        exercicios: treino.exercicios.filter(({ id }) => !ids.has(id)),
      }))
    },
    moverTreino: (deId: string, paraId: string) => {
      const de = treinos.findIndex((treino) => treino.id === deId)
      const para = treinos.findIndex((treino) => treino.id === paraId)
      if (de < 0 || para < 0) return
      atualizarTreinos(arrayMove(treinos, de, para))
    },
    moverExercicio: (treinoId: string, deId: string, paraId: string) =>
      alterarTreino(treinoId, (treino) => {
        const de = treino.exercicios.findIndex((exercicio) => exercicio.id === deId)
        const para = treino.exercicios.findIndex((exercicio) => exercicio.id === paraId)
        if (de < 0 || para < 0) return treino
        return { ...treino, exercicios: arrayMove(treino.exercicios, de, para) }
      }),
  }
}

export type MeuTreinoEstado = ReturnType<typeof useMeuTreino>
