import { useEffect, useState } from 'react'
import { cx } from '~/shared/lib/cx'

/** Evento usado pelo treinamento para abrir a aba que guarda o item explicado. */
export const EVENTO_ABA = 'conectatea:aba'

/**
 * Divide uma página longa em partes no celular e no tablet. No computador tudo continua à vista:
 * `em(id)` só esconde o cartão abaixo do ponto `lg`.
 */
export function useAbas<T extends string>(primeira: T) {
  const [ativa, setAtiva] = useState<T>(primeira)
  useEffect(() => {
    const abrir = (e: Event) => setAtiva((e as CustomEvent<T>).detail)
    document.addEventListener(EVENTO_ABA, abrir)
    return () => document.removeEventListener(EVENTO_ABA, abrir)
  }, [])
  return {
    ativa,
    setAtiva,
    em: (...ids: T[]) =>
      cx(
        ids.map((id) => `aba--${id}`).join(' '),
        !ids.includes(ativa) && 'max-lg:hidden',
      ),
  }
}
