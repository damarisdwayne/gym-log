import { ChevronLeft, ChevronRight } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { formatarData } from '@/lib/date'

type SeletorDataProps = {
  titulo: string
  datas: string[]
  data: string
  onChange: (data: string) => void
}

export const SeletorData = ({
  titulo,
  datas,
  data,
  onChange,
}: SeletorDataProps) => {
  const indice = datas.indexOf(data)

  return (
    <div className="flex items-center justify-between gap-1">
      <Button
        variant="ghost"
        size="icon"
        disabled={indice <= 0}
        onClick={() => onChange(datas[indice - 1])}
        aria-label={`${titulo}: data anterior`}
      >
        <ChevronLeft className="size-4" />
      </Button>
      <span className="flex flex-col items-center text-center">
        <span className="text-[11px] text-muted-foreground">{titulo}</span>
        <span className="text-sm font-medium tabular-nums">
          {formatarData(data)}
        </span>
      </span>
      <Button
        variant="ghost"
        size="icon"
        disabled={indice >= datas.length - 1}
        onClick={() => onChange(datas[indice + 1])}
        aria-label={`${titulo}: próxima data`}
      >
        <ChevronRight className="size-4" />
      </Button>
    </div>
  )
}
