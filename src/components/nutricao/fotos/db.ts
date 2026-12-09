import type { FotoSalva, Pose } from './types'

const DB_NOME = 'gym-log'
const DB_VERSAO = 1
const STORE = 'fotos'

const abrir = () =>
  new Promise<IDBDatabase>((resolve, reject) => {
    const request = indexedDB.open(DB_NOME, DB_VERSAO)
    request.onupgradeneeded = () => {
      if (!request.result.objectStoreNames.contains(STORE))
        request.result.createObjectStore(STORE, { keyPath: 'id' })
    }
    request.onsuccess = () => resolve(request.result)
    request.onerror = () => reject(request.error)
  })

const transacao = async <T>(
  modo: IDBTransactionMode,
  operacao: (store: IDBObjectStore) => IDBRequest<T>,
) => {
  const db = await abrir()
  return new Promise<T>((resolve, reject) => {
    const request = operacao(db.transaction(STORE, modo).objectStore(STORE))
    request.onsuccess = () => resolve(request.result)
    request.onerror = () => reject(request.error)
  }).finally(() => db.close())
}

export const listarFotos = () =>
  transacao<FotoSalva[]>('readonly', (store) => store.getAll())

export const gravarFoto = (foto: FotoSalva) =>
  transacao('readwrite', (store) => store.put(foto))

export const apagarFoto = (id: string) =>
  transacao('readwrite', (store) => store.delete(id))

export const atualizarPose = async (id: string, pose: Pose) => {
  const foto = await transacao<FotoSalva | undefined>('readonly', (store) =>
    store.get(id),
  )
  if (foto) await gravarFoto({ ...foto, pose })
}
