import { useRef, useState } from 'react'
import { ImagePlus, Loader2 } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { todayISO } from '@/lib/date'

type AdicionarFotosProps = {
  onAdicionar: (data: string, arquivos: File[]) => Promise<void>
}

export const AdicionarFotos = ({ onAdicionar }: AdicionarFotosProps) => {
  const inputRef = useRef<HTMLInputElement>(null)
  const [data, setData] = useState(todayISO)
  const [salvando, setSalvando] = useState(false)

  const handleArquivos = async (arquivos: File[]) => {
    if (arquivos.length === 0) return
    setSalvando(true)
    try {
      await onAdicionar(data, arquivos)
    } catch {
      window.alert('Não consegui salvar as fotos.')
    } finally {
      setSalvando(false)
    }
  }

  return (
    <div className="flex items-end gap-2 rounded-lg border border-border p-3">
      <div className="flex min-w-0 flex-1 flex-col gap-1.5">
        <Label htmlFor="foto-data">Data</Label>
        <Input
          id="foto-data"
          type="date"
          value={data}
          max={todayISO()}
          onChange={(event) => setData(event.target.value)}
        />
      </div>
      <Button
        onClick={() => inputRef.current?.click()}
        disabled={!data || salvando}
      >
        {salvando ? (
          <Loader2 className="size-4 animate-spin" />
        ) : (
          <ImagePlus className="size-4" />
        )}
        Adicionar fotos
      </Button>
      <input
        ref={inputRef}
        type="file"
        accept="image/*"
        multiple
        className="hidden"
        onChange={(event) => {
          void handleArquivos([...(event.target.files ?? [])])
          event.target.value = ''
        }}
      />
    </div>
  )
}
