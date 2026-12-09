import { useMemo, useState } from 'react'
import { formatarData } from '@/lib/date'
import { AdicionarFotos } from './adicionar-fotos'
import { FotoViewer } from './foto-viewer'
import type { Foto } from './types'
import { useFotos } from './use-fotos'
import { agruparPorData } from './utils'

export const MinhasFotos = () => {
  const { fotos, carregando, adicionar, remover } = useFotos()
  const [aberta, setAberta] = useState<Foto | null>(null)
  const grupos = useMemo(() => agruparPorData(fotos), [fotos])

  return (
    <div className="flex flex-col gap-3">
      <AdicionarFotos onAdicionar={adicionar} />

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
          <div className="grid grid-cols-3 gap-1.5">
            {grupo.fotos.map((foto) => (
              <button
                key={foto.id}
                type="button"
                onClick={() => setAberta(foto)}
                className="aspect-[3/4] overflow-hidden rounded-md bg-muted"
              >
                <img
                  src={foto.url}
                  alt={`Foto de ${formatarData(foto.data)}`}
                  loading="lazy"
                  className="size-full object-cover"
                />
              </button>
            ))}
          </div>
        </div>
      ))}

      <FotoViewer
        foto={aberta}
        onFechar={() => setAberta(null)}
        onApagar={(foto) => void remover(foto)}
      />
    </div>
  )
}
