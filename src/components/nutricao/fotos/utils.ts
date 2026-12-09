import type { Foto, GrupoFotos } from './types'

const LADO_MAXIMO = 1600
const QUALIDADE = 0.82

export const redimensionar = async (arquivo: File): Promise<Blob> => {
  const bitmap = await createImageBitmap(arquivo)
  const escala = Math.min(1, LADO_MAXIMO / Math.max(bitmap.width, bitmap.height))
  const canvas = document.createElement('canvas')
  canvas.width = Math.round(bitmap.width * escala)
  canvas.height = Math.round(bitmap.height * escala)
  canvas.getContext('2d')?.drawImage(bitmap, 0, 0, canvas.width, canvas.height)
  bitmap.close()

  return new Promise((resolve) =>
    canvas.toBlob(
      (blob) => resolve(blob ?? arquivo),
      'image/jpeg',
      QUALIDADE,
    ),
  )
}

export const agruparPorData = (fotos: Foto[]): GrupoFotos[] => {
  const grupos = new Map<string, Foto[]>()
  for (const foto of fotos)
    grupos.set(foto.data, [...(grupos.get(foto.data) ?? []), foto])

  return [...grupos.entries()]
    .sort(([a], [b]) => b.localeCompare(a))
    .map(([data, doDia]) => ({
      data,
      fotos: doDia.sort((a, b) => a.criadaEm - b.criadaEm),
    }))
}
