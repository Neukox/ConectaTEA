import { flushSync } from 'react-dom'
import { semMovimento } from './preferencias'

/**
 * Aplica uma mudança de estado deslizando os itens para o novo lugar, em vez de trocá-los de
 * repente. Itens participam ao receber um `viewTransitionName` único.
 */
export function comTransicao(mudar: () => void) {
  if (!document.startViewTransition || semMovimento()) return mudar()
  document.startViewTransition(() => flushSync(mudar))
}
