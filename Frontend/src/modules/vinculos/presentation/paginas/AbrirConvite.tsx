import { Navigate, useLocation } from 'react-router'
import { useSessao } from '~/modules/autenticacao'
import { rotas, vinculoDe } from '~/shared/config/rotas'

/** O link do e-mail serve para os dois perfis: leva cada pessoa à tela da própria área. */
export function AbrirConvite() {
  const { search } = useLocation()
  const usuario = useSessao('responsavel')
  return usuario ? (
    <Navigate
      replace
      to={vinculoDe[usuario.perfil] + search}
    />
  ) : (
    <Navigate
      replace
      to={rotas.login}
      state={{ voltarPara: rotas.convite + search }}
    />
  )
}
