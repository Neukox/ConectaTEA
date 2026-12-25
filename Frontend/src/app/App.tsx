import { useEffect } from 'react'
import { useLocation, useRoutes, type RouteObject } from 'react-router'
import { rotas } from '~/shared/config/rotas'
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

export function App({
  extras = [],
}: {
  /** Telas que só existem na prévia. */ extras?: RouteObject[]
}) {
  const { pathname } = useLocation()
  useCanvas(pathname)
  const telas = useRoutes([...extras, ...rotasDoApp])
  return (
    <Provedores>
      <Fronteira>
        {telas}
        <Rolagem />
      </Fronteira>
    </Provedores>
  )
}
