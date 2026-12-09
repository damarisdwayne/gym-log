import { useMemo, useState } from 'react'
import { formatarData } from '@/lib/date'
import { AdicionarFotos } from './adicionar-fotos'
import { ClassificarFotos } from './classificar-fotos'
import { CompararFotos } from './comparar-fotos'
import { FotoMiniatura } from './foto-miniatura'
import { FotoViewer } from './foto-viewer'
import type { Foto, Pose } from './types'
import { useFotos } from './use-fotos'
import { agruparPorData } from './utils'

export const MinhasFotos = () => {
  const { fotos, carregando, adicionar, mudarPose, remover } = useFotos()
  const [abertaId, setAbertaId] = useState<string | null>(null)
  const grupos = useMemo(() => agruparPorData(fotos), [fotos])
  const aberta = fotos.find((foto) => foto.id === abertaId)
  const semPose = grupos.flatMap((grupo) =>
    grupo.fotos.filter((foto) => !foto.pose),
  )
  const abrir = (foto: Foto) => setAbertaId(foto.id)
  const handleMudarPose = (foto: Foto, pose: Pose) =>
    void mudarPose(foto.id, pose)

  return (
    <div className="flex flex-col gap-3">
      {semPose.length > 0 && (
        <ClassificarFotos
          fotos={semPose}
          onMudarPose={handleMudarPose}
          onAbrir={abrir}
        />
      )}

      {fotos.length > 0 && <CompararFotos fotos={fotos} onAbrir={abrir} />}

      <AdicionarFotos fotos={fotos} onAdicionar={adicionar} onAbrir={abrir} />

      {!carregando && grupos.length === 0 && (
        <p className="rounded-lg border border-dashed border-border p-4 text-sm text-muted-foreground">
          Nenhuma foto ainda. Elas ficam salvas só neste aparelho.
        </p>
      )}

      {grupos.map((grupo) => (
        <div key={grupo.data} className="flex flex-col gap-1.5">
          <span className="px-1 text-xs font-medium text-muted-foreground">
            {formatarData(grupo.data)}
          </span>
          <div className="grid grid-cols-4 gap-1.5">
            {grupo.fotos.map((foto) => (
              <FotoMiniatura key={foto.id} foto={foto} onAbrir={abrir} />
            ))}
          </div>
        </div>
      ))}

      <FotoViewer
        foto={aberta}
        onFechar={() => setAbertaId(null)}
        onMudarPose={handleMudarPose}
        onApagar={(foto) => void remover(foto)}
      />
    </div>
  )
}
