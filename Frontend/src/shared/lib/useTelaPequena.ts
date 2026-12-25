import { useCallback, useSyncExternalStore } from 'react'

/** Celular e tablet: abaixo do ponto em que o menu lateral aparece. */
const ATE_TABLET = '(width < 82rem)'
/** Só celular. */
export const SO_CELULAR = '(width < 40rem)'

export function useTelaPequena(consulta = ATE_TABLET) {
  const assinar = useCallback(
    (avisar: () => void) => {
      const midia = window.matchMedia?.(consulta)
      midia?.addEventListener('change', avisar)
      return () => midia?.removeEventListener('change', avisar)
    },
    [consulta],
  )
  return useSyncExternalStore(
    assinar,
    () => window.matchMedia?.(consulta).matches === true,
  )
}
