import { useState } from 'react'
import { Droplets, FileText } from 'lucide-react'
import { Segmented } from '@/components/ui/segmented'
import { MacroStats } from '../macro-stats'
import { dietaDoDia, PLANO, PLANOS } from './data'
import { RefeicaoCard } from './refeicao-card'

export { DIETA_PADRAO, PLANO, PLANOS } from './data'
export type { Macros } from './types'

const OPCOES_PLANO = PLANOS.map((plano, indice) => ({
  value: plano.id,
  label: plano.prescritoEm,
  description: indice === 0 ? 'atual' : 'anterior',
}))

export const PlanoAlimentar = () => {
  const [planoId, setPlanoId] = useState(PLANO.id)
  const [dietaId, setDietaId] = useState(() => dietaDoDia(PLANO).id)
  const [refeicaoId, setRefeicaoId] = useState<string>()

  const plano = PLANOS.find((item) => item.id === planoId) ?? PLANO
  const dieta = plano.dietas.find((item) => item.id === dietaId) ?? plano.dietas[0]
  const opcoesDieta = plano.dietas.map((item) => ({
    value: item.id,
    label: item.titulo,
    description: `${item.calorias} kcal`,
  }))
  const refeicao =
    dieta.refeicoes.find((item) => item.id === refeicaoId) ?? dieta.refeicoes[0]
  const opcoesRefeicao = dieta.refeicoes.map((item) => ({
    value: item.id,
    label: item.atalho,
    icon: item.emoji,
  }))

  return (
    <div className="flex flex-col gap-3">
      {PLANOS.length > 1 && (
        <Segmented
          label="Plano"
          options={OPCOES_PLANO}
          value={plano.id}
          onChange={setPlanoId}
        />
      )}

      <div className="flex flex-wrap items-baseline gap-x-2 gap-y-1 text-xs">
        <span className="font-medium text-primary">📅 {plano.prescritoEm}</span>
        <span className="text-muted-foreground">· {plano.nutricionista}</span>
        <a
          href={dieta.arquivo}
          target="_blank"
          rel="noopener noreferrer"
          className="ml-auto inline-flex items-center gap-1 rounded-md border border-border px-2 py-1 text-muted-foreground transition-colors hover:bg-muted hover:text-foreground"
        >
          <FileText className="size-3" />
          PDF
        </a>
      </div>

      {plano.orientacoes.map((orientacao) => (
        <p key={orientacao} className="flex items-center gap-1.5 text-xs text-muted-foreground">
          <Droplets className="size-3.5 shrink-0 text-primary" />
          {orientacao}
        </p>
      ))}

      <Segmented label="Dia" options={opcoesDieta} value={dieta.id} onChange={setDietaId} />

      <MacroStats calorias={dieta.calorias} macros={dieta.macros} />

      <Segmented
        label="Refeição"
        options={opcoesRefeicao}
        value={refeicao.id}
        onChange={setRefeicaoId}
        className={opcoesRefeicao.length > 4 ? 'grid-flow-row grid-cols-3' : undefined}
      />

      <RefeicaoCard key={`${plano.id}-${dieta.id}-${refeicao.id}`} refeicao={refeicao} />
    </div>
  )
}
