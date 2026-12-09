import { useCallback, useEffect, useRef, useState } from 'react'
import { apagarFoto, gravarFoto, listarFotos } from './db'
import type { Foto, FotoSalva } from './types'
import { redimensionar } from './utils'

const paraFoto = ({ imagem, ...resto }: FotoSalva): Foto => ({
  ...resto,
  url: URL.createObjectURL(imagem),
})

export const useFotos = () => {
  const [fotos, setFotos] = useState<Foto[]>([])
  const [carregando, setCarregando] = useState(true)
  const urls = useRef(new Set<string>())

  const registrar = useCallback((salvas: FotoSalva[]) => {
    const novas = salvas.map(paraFoto)
    novas.forEach((foto) => urls.current.add(foto.url))
    return novas
  }, [])

  useEffect(() => {
    const ativas = urls.current
    let ativo = true
    listarFotos()
      .then((salvas) => {
        if (ativo) setFotos(registrar(salvas))
      })
      .catch(() => undefined)
      .finally(() => {
        if (ativo) setCarregando(false)
      })
    return () => {
      ativo = false
      ativas.forEach((url) => URL.revokeObjectURL(url))
      ativas.clear()
    }
  }, [registrar])

  const adicionar = useCallback(
    async (data: string, arquivos: File[]) => {
      const salvas = await Promise.all(
        arquivos.map(async (arquivo, indice) => {
          const salva: FotoSalva = {
            id: crypto.randomUUID(),
            data,
            criadaEm: Date.now() + indice,
            imagem: await redimensionar(arquivo),
          }
          await gravarFoto(salva)
          return salva
        }),
      )
      const novas = registrar(salvas)
      setFotos((atuais) => [...atuais, ...novas])
    },
    [registrar],
  )

  const remover = useCallback(async (foto: Foto) => {
    await apagarFoto(foto.id)
    URL.revokeObjectURL(foto.url)
    urls.current.delete(foto.url)
    setFotos((atuais) => atuais.filter((item) => item.id !== foto.id))
  }, [])

  return { fotos, carregando, adicionar, remover }
}
