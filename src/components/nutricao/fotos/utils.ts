import { POSES } from './constants'
import type { Foto, GrupoFotos, Pose } from './types'

const LADO_MAXIMO = 1600
const QUALIDADE = 0.82

const ORDEM_POSE = POSES.map(({ value }) => value)

const ordemDaFoto = (foto: Foto) =>
  foto.pose ? ORDEM_POSE.indexOf(foto.pose) : ORDEM_POSE.length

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
      fotos: doDia.sort(
        (a, b) => ordemDaFoto(a) - ordemDaFoto(b) || a.criadaEm - b.criadaEm,
      ),
    }))
}

export const fotoDaPose = (fotos: Foto[], data: string, pose: Pose) =>
  fotos
    .filter((foto) => foto.data === data && foto.pose === pose)
    .sort((a, b) => b.criadaEm - a.criadaEm)[0]

export const datasDaPose = (fotos: Foto[], pose: Pose) =>
  [
    ...new Set(
      fotos.filter((foto) => foto.pose === pose).map((foto) => foto.data),
    ),
  ].sort()
