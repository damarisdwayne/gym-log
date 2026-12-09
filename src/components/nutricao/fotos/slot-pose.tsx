import { ImagePlus, Loader2 } from 'lucide-react'
import { NOME_POSE } from './constants'
import { FotoMiniatura } from './foto-miniatura'
import type { Foto, Pose } from './types'

type SlotPoseProps = {
  pose: Pose
  foto?: Foto
  salvando: boolean
  onEscolher: (pose: Pose) => void
  onAbrir: (foto: Foto) => void
}

export const SlotPose = ({
  pose,
  foto,
  salvando,
  onEscolher,
  onAbrir,
}: SlotPoseProps) => {
  if (foto) return <FotoMiniatura foto={foto} onAbrir={onAbrir} />

  return (
    <button
      type="button"
      onClick={() => onEscolher(pose)}
      disabled={salvando}
      className="flex flex-col gap-1 text-left"
    >
      <span className="flex aspect-[3/4] w-full items-center justify-center rounded-md border border-dashed border-border text-muted-foreground transition-colors hover:bg-muted hover:text-foreground">
        {salvando ? (
          <Loader2 className="size-5 animate-spin" />
        ) : (
          <ImagePlus className="size-5" />
        )}
      </span>
      <span className="truncate text-[11px] text-muted-foreground">
        {NOME_POSE[pose]}
      </span>
    </button>
  )
}
