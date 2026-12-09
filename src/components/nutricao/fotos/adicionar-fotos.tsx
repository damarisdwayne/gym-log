import { useRef, useState } from 'react'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { todayISO } from '@/lib/date'
import { POSES } from './constants'
import { SlotPose } from './slot-pose'
import type { Foto, Pose } from './types'
import { fotoDaPose } from './utils'

type AdicionarFotosProps = {
  fotos: Foto[]
  onAdicionar: (data: string, pose: Pose, arquivo: File) => Promise<void>
  onAbrir: (foto: Foto) => void
}

export const AdicionarFotos = ({
  fotos,
  onAdicionar,
  onAbrir,
}: AdicionarFotosProps) => {
  const inputRef = useRef<HTMLInputElement>(null)
  const poseEscolhida = useRef<Pose | null>(null)
  const [data, setData] = useState(todayISO)
  const [salvando, setSalvando] = useState<Pose | null>(null)

  const handleEscolher = (pose: Pose) => {
    poseEscolhida.current = pose
    inputRef.current?.click()
  }

  const handleArquivo = async (arquivo: File | undefined) => {
    const pose = poseEscolhida.current
    if (!arquivo || !pose) return
    setSalvando(pose)
    try {
      await onAdicionar(data, pose, arquivo)
    } catch {
      window.alert('Não consegui salvar a foto.')
    } finally {
      setSalvando(null)
    }
  }

  return (
    <div className="flex flex-col gap-3 rounded-lg border border-border p-3">
      <div className="flex flex-col gap-1.5">
        <Label htmlFor="foto-data">Data das fotos</Label>
        <Input
          id="foto-data"
          type="date"
          value={data}
          max={todayISO()}
          onChange={(event) => setData(event.target.value)}
        />
      </div>
      <div className="grid grid-cols-4 gap-1.5">
        {POSES.map(({ value }) => (
          <SlotPose
            key={value}
            pose={value}
            foto={data ? fotoDaPose(fotos, data, value) : undefined}
            salvando={salvando === value}
            onEscolher={handleEscolher}
            onAbrir={onAbrir}
          />
        ))}
      </div>
      <input
        ref={inputRef}
        type="file"
        accept="image/*"
        className="hidden"
        onChange={(event) => {
          void handleArquivo(event.target.files?.[0])
          event.target.value = ''
        }}
      />
    </div>
  )
}
