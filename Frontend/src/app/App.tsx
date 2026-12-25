import { useEffect } from 'react'
import { useLocation, useRoutes, type RouteObject } from 'react-router'
import { useSimulacao } from '~/shared/application/simulacao'
import { painelDe, rotas } from '~/shared/config/rotas'
import { isolarMemoria } from '~/shared/lib/guardar'
import { Provedores } from './composicao/Provedores'
import { Fronteira } from './Fronteira'
import { rotasDoApp } from './rotas'

const telasDeAcesso: string[] = [
  rotas.login,
  rotas.registro,
  rotas.recuperar,
  rotas.novaSenha,
  rotas.confirmarEmail,
]

/** Largura de referência da tela atual (ver `estilos.css`). */
function useCanvas(pathname: string) {
  useEffect(() => {
    document.documentElement.dataset.canvas = telasDeAcesso.includes(pathname)
      ? 'acesso'
      : '1672'
  }, [pathname])
}

/** Fica depois das telas para rolar só quando o conteúdo já existe. */
function Rolagem() {
  const { pathname, hash } = useLocation()
  useEffect(() => {
    if (hash) document.getElementById(hash.slice(1))?.scrollIntoView()
    else window.scrollTo({ top: 0, behavior: 'instant' })
  }, [pathname, hash])
  return null
}

/** Fica antes das telas para a memória já estar separada quando elas forem ler ou gravar. */
function MemoriaDaSimulacao() {
  const { ativa } = useSimulacao()
  useEffect(() => (ativa ? isolarMemoria() : undefined), [ativa])
  return null
}

const areas = Object.values(painelDe)

/** Um link para o site, para a entrada ou para o cadastro leva de volta ao app de verdade. */
function SaidaDaSimulacao() {
  const { sair } = useSimulacao()
  const { pathname, search, hash } = useLocation()
  useEffect(
    () => sair(pathname + search + hash),
    [sair, pathname, search, hash],
  )
  return null
}

export function App({
  extras = [],
}: {
  /** Telas que só existem na prévia. */ extras?: RouteObject[]
}) {
  const { pathname } = useLocation()
  const { ativa } = useSimulacao()
  useCanvas(pathname)
  const telas = useRoutes([...extras, ...rotasDoApp])
  if (ativa && !areas.some((area) => pathname.startsWith(area)))
    return <SaidaDaSimulacao />
  return (
    <Provedores simulando={ativa}>
      <MemoriaDaSimulacao />
      <Fronteira>
        {telas}
        <Rolagem />
      </Fronteira>
    </Provedores>
  )
}
