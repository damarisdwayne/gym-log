import { Segmented } from '@/components/ui/segmented'
import { formatarData } from '@/lib/date'
import { POSES } from './constants'
import type { Foto, Pose } from './types'

type ClassificarFotosProps = {
  fotos: Foto[]
  onMudarPose: (foto: Foto, pose: Pose) => void
  onAbrir: (foto: Foto) => void
}

export const ClassificarFotos = ({
  fotos,
  onMudarPose,
  onAbrir,
}: ClassificarFotosProps) => (
  <div className="flex flex-col gap-3 rounded-lg border border-primary/30 bg-primary/5 p-3">
    <div className="flex flex-col gap-0.5">
      <span className="text-sm font-medium">
        {fotos.length === 1 ? '1 foto sem posição' : `${fotos.length} fotos sem posição`}
      </span>
      <span className="text-xs text-muted-foreground">
        Toque na posição de cada uma pra ela entrar na comparação.
      </span>
    </div>
    <ul className="flex flex-col gap-3">
      {fotos.map((foto) => (
        <li key={foto.id} className="flex gap-3">
          <button
            type="button"
            onClick={() => onAbrir(foto)}
            className="aspect-[3/4] w-20 shrink-0 overflow-hidden rounded-md bg-muted"
          >
            <img
              src={foto.url}
              alt={`Foto de ${formatarData(foto.data)}`}
              loading="lazy"
              className="size-full object-cover"
            />
          </button>
          <div className="flex min-w-0 flex-1 flex-col gap-1.5">
            <span className="text-xs text-muted-foreground">
              {formatarData(foto.data)}
            </span>
            <Segmented
              label={`Posição da foto de ${formatarData(foto.data)}`}
              options={POSES}
              value={null}
              onChange={(pose) => onMudarPose(foto, pose)}
              className="grid-flow-row grid-cols-2 [&>button]:min-h-9 [&>button]:px-1 [&>button]:py-1 [&>button]:text-xs"
            />
          </div>
        </li>
      ))}
    </ul>
  </div>
)
