import { Trash } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Sheet } from '@/components/ui/sheet'
import { formatarData } from '@/lib/date'
import type { Foto } from './types'

type FotoViewerProps = {
  foto: Foto | null
  onFechar: () => void
  onApagar: (foto: Foto) => void
}

export const FotoViewer = ({ foto, onFechar, onApagar }: FotoViewerProps) => {
  if (!foto) return null

  const handleApagar = () => {
    if (!window.confirm(`Apagar esta foto de ${formatarData(foto.data)}?`))
      return
    onApagar(foto)
    onFechar()
  }

  return (
    <Sheet
      open
      title={`Foto de ${formatarData(foto.data)}`}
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
      <img
        src={foto.url}
        alt={`Foto de ${formatarData(foto.data)}`}
        className="mx-auto max-h-[75dvh] w-auto rounded-lg object-contain"
      />
    </Sheet>
  )
}
