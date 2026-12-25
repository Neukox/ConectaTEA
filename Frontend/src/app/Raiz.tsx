import { useMemo, useSyncExternalStore } from 'react'
import { BrowserRouter } from 'react-router'
import { ContextoDaSimulacao } from '~/shared/application/simulacao'
import { painelDe } from '~/shared/config/rotas'
import { App } from './App'

const BASE = '/simulacao'

const naSimulacao = () =>
  window.location.pathname === BASE ||
  window.location.pathname.startsWith(`${BASE}/`)

function ouvir(ouvinte: () => void) {
  window.addEventListener('popstate', ouvinte)
  return () => window.removeEventListener('popstate', ouvinte)
}

/** Sem recarregar a página: depois de recarregar, o navegador bloquearia a voz do Capi. */
function irPara(endereco: string) {
  window.history.pushState(null, '', endereco)
  window.dispatchEvent(new PopStateEvent('popstate'))
}

/** O app e a simulação têm o mesmo código, em endereços e memórias separados. */
export function Raiz() {
  const ativa = useSyncExternalStore(ouvir, naSimulacao)
  const simulacao = useMemo(
    () => ({
      ativa,
      abrir: (perfil: keyof typeof painelDe) => irPara(BASE + painelDe[perfil]),
      sair: irPara,
    }),
    [ativa],
  )
  const base = ativa ? BASE : '/'
  return (
    <ContextoDaSimulacao value={simulacao}>
      <BrowserRouter
        key={base}
        basename={base}
      >
        <App />
      </BrowserRouter>
    </ContextoDaSimulacao>
  )
}
