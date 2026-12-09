import { Trash } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Segmented } from '@/components/ui/segmented'
import { Sheet } from '@/components/ui/sheet'
import { formatarData } from '@/lib/date'
import { NOME_POSE, POSES, SEM_POSE } from './constants'
import type { Foto, Pose } from './types'

type FotoViewerProps = {
  foto?: Foto
  onFechar: () => void
  onMudarPose: (foto: Foto, pose: Pose) => void
  onApagar: (foto: Foto) => void
}

export const FotoViewer = ({
  foto,
  onFechar,
  onMudarPose,
  onApagar,
}: FotoViewerProps) => {
  if (!foto) return null

  const legenda = foto.pose ? NOME_POSE[foto.pose] : SEM_POSE

  const handleApagar = () => {
    if (!window.confirm(`Apagar esta foto de ${formatarData(foto.data)}?`))
      return
    onApagar(foto)
    onFechar()
  }

  return (
    <Sheet
      open
      title={`${legenda} · ${formatarData(foto.data)}`}
      onClose={onFechar}
      actions={
        <Button
          variant="ghost"
          size="icon"
          onClick={handleApagar}
          aria-label="Apagar foto"
        >
          <Trash className="size-4" />
        </Button>
      }
    >
      <div className="flex flex-col gap-3">
        <Segmented
          label="Posição"
          options={POSES}
          value={foto.pose ?? null}
          onChange={(pose) => onMudarPose(foto, pose)}
          className="[&>button]:px-1 [&>button]:text-xs"
        />
        <img
          src={foto.url}
          alt={`${legenda} em ${formatarData(foto.data)}`}
          className="mx-auto max-h-[70dvh] w-auto rounded-lg object-contain"
        />
      </div>
    </Sheet>
  )
}
