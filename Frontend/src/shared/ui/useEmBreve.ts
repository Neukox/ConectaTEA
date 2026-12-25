import { useAviso } from './useAviso'

/** Ação que o design prevê, mas que ainda depende da API: avisa em vez de não fazer nada. */
export function useEmBreve() {
  const avisar = useAviso()
  return (acao: string) => () => avisar(`${acao}: chega na próxima etapa.`)
}
