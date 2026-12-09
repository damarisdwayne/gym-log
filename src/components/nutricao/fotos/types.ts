export type Pose = 'frente' | 'ladoEsquerdo' | 'ladoDireito' | 'costas'

export type FotoSalva = {
  id: string
  data: string
  criadaEm: number
  pose?: Pose
  imagem: Blob
}

export type Foto = Omit<FotoSalva, 'imagem'> & {
  url: string
}

export type GrupoFotos = {
  data: string
  fotos: Foto[]
}
