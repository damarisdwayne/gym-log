import { ArrowLeftRight } from 'lucide-react'
import { UltimaCarga } from './ultima-carga'
import { useUltimoRegistro } from './ultimos-registros'

type SubstituicaoLinhaProps = {
  nome: string
}

export const SubstituicaoLinha = ({ nome }: SubstituicaoLinhaProps) => {
  const ultimo = useUltimoRegistro(nome)

  return (
    <span className="flex items-start gap-1.5 text-xs text-muted-foreground">
      <ArrowLeftRight className="mt-0.5 size-3 shrink-0" aria-hidden />
      <span className="min-w-0 tabular-nums">
        <span className="sr-only">Substituição: </span>
        <span className="text-foreground">{nome}</span>
        {' — '}
        {ultimo ? <UltimaCarga ultimo={ultimo} /> : 'sem registro'}
      </span>
    </span>
  )
}
