export type FotoSalva = {
  id: string
  data: string
  criadaEm: number
  imagem: Blob
}

export type Foto = Omit<FotoSalva, 'imagem'> & {
  url: string
}

export type GrupoFotos = {
  data: string
  fotos: Foto[]
}
