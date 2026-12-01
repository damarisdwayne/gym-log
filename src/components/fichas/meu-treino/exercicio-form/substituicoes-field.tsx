import { Plus, X } from 'lucide-react'
import { NameField } from '@/components/exercise-form/name-field'
import { Button } from '@/components/ui/button'
import { Label } from '@/components/ui/label'

type SubstituicoesFieldProps = {
  chave: string
  valores: string[]
  exerciseNames: string[]
  onChange: (valores: string[]) => void
}

export const SubstituicoesField = ({ chave, valores, exerciseNames, onChange }: SubstituicoesFieldProps) => {
  const alterar = (indice: number, valor: string) =>
    onChange(valores.map((atual, posicao) => (posicao === indice ? valor : atual)))
  const remover = (indice: number) => onChange(valores.filter((_, posicao) => posicao !== indice))

  return (
    <div className="flex flex-col gap-1.5">
      <Label>Substituições</Label>
      {valores.map((valor, indice) => (
        <div key={indice} className="flex items-center gap-1">
          <div className="min-w-0 flex-1">
            <NameField
              id={`substituicao-${chave}-${indice}`}
              label={`${indice + 1}ª substituição`}
              placeholder="Ex.: Cadeira extensora"
              hideLabel
              value={valor}
              options={exerciseNames}
              onChange={(novo) => alterar(indice, novo)}
            />
          </div>
          <Button
            variant="ghost"
            size="icon"
            className="shrink-0"
            onClick={() => remover(indice)}
            aria-label={`Remover a ${indice + 1}ª substituição`}
          >
            <X className="size-4" />
          </Button>
        </div>
      ))}
      <Button variant="outline" size="sm" className="self-start" onClick={() => onChange([...valores, ''])}>
        <Plus className="size-4" />
        Adicionar substituição
      </Button>
    </div>
  )
}
