import { useSyncExternalStore } from 'react'

/** Último item criado ou alterado, para a lista mostrar onde ele entrou. Ex.: `meta-12`. */
let atual = ''
const ouvintes = new Set<() => void>()

export function destacar(id: string) {
  atual = id
  ouvintes.forEach((avisar) => avisar())
}

export function useDestaque() {
  return useSyncExternalStore(
    (ouvinte) => {
      ouvintes.add(ouvinte)
      return () => ouvintes.delete(ouvinte)
    },
    () => atual,
  )
}
