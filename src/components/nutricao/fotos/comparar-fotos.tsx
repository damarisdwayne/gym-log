import { useState } from 'react'
import { Segmented } from '@/components/ui/segmented'
import { NOME_POSE, POSES } from './constants'
import { SeletorData } from './seletor-data'
import type { Foto, Pose } from './types'
import { datasDaPose, fotoDaPose } from './utils'

type Escolha = { antes?: string; depois?: string }

type CompararFotosProps = {
  fotos: Foto[]
  onAbrir: (foto: Foto) => void
}

export const CompararFotos = ({ fotos, onAbrir }: CompararFotosProps) => {
  const [pose, setPose] = useState<Pose>('frente')
  const [escolha, setEscolha] = useState<Escolha>({})
  const datas = datasDaPose(fotos, pose)

  const valida = (data?: string) =>
    data && datas.includes(data) ? data : undefined
  const depois = valida(escolha.depois) ?? datas.at(-1)
  const antes = valida(escolha.antes) ?? datas.at(-2) ?? depois

  const lados = [
    { titulo: 'Antes', data: antes, chave: 'antes' as const },
    { titulo: 'Depois', data: depois, chave: 'depois' as const },
  ]

  return (
    <div className="flex flex-col gap-3 rounded-lg border border-border p-3">
      <Segmented
        label="Posição"
        options={POSES}
        value={pose}
        onChange={(nova) => {
          setPose(nova)
          setEscolha({})
        }}
        className="[&>button]:px-1 [&>button]:text-xs"
      />

      {datas.length < 2 ? (
        <p className="text-xs text-muted-foreground">
          Adicione fotos de {NOME_POSE[pose].toLowerCase()} em duas datas pra
          comparar.
        </p>
      ) : (
        <div className="grid grid-cols-2 gap-2">
          {lados.map(({ titulo, data, chave }) => {
            if (!data) return null
            const foto = fotoDaPose(fotos, data, pose)
            return (
              <div key={chave} className="flex flex-col gap-1">
                <SeletorData
                  titulo={titulo}
                  datas={datas}
                  data={data}
                  onChange={(nova) =>
                    setEscolha((atual) => ({ ...atual, [chave]: nova }))
                  }
                />
                {foto && (
                  <button
                    type="button"
                    onClick={() => onAbrir(foto)}
                    className="aspect-[3/4] overflow-hidden rounded-md bg-muted"
                  >
                    <img
                      src={foto.url}
                      alt={`${NOME_POSE[pose]} — ${titulo}`}
                      className="size-full object-cover"
                    />
                  </button>
                )}
              </div>
            )
          })}
        </div>
      )}
    </div>
  )
}
