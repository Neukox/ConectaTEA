import { useEffect } from 'react'

/** Atualiza o título da aba a cada tela. */
export function useTitulo(titulo: string) {
  useEffect(() => {
    document.title = `${titulo} | ConectaTEA`
  }, [titulo])
}
