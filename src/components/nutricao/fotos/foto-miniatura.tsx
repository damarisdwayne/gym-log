import { formatarData } from '@/lib/date'
import { NOME_POSE, SEM_POSE } from './constants'
import type { Foto } from './types'

type FotoMiniaturaProps = {
  foto: Foto
  onAbrir: (foto: Foto) => void
}

export const FotoMiniatura = ({ foto, onAbrir }: FotoMiniaturaProps) => {
  const legenda = foto.pose ? NOME_POSE[foto.pose] : SEM_POSE

  return (
    <button
      type="button"
      onClick={() => onAbrir(foto)}
      className="flex flex-col gap-1 text-left"
    >
      <span className="aspect-[3/4] w-full overflow-hidden rounded-md bg-muted">
        <img
          src={foto.url}
          alt={`${legenda} em ${formatarData(foto.data)}`}
          loading="lazy"
          className="size-full object-cover"
        />
      </span>
      <span className="truncate text-[11px] text-muted-foreground">
        {legenda}
      </span>
    </button>
  )
}
