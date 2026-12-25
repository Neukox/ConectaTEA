import { Navigate, Outlet, useLocation, useNavigate } from 'react-router'
import { useAcesso, useSessao, type Usuario } from '~/modules/autenticacao'
import { useNaoLidas } from '~/modules/notificacoes'
import { useTreino } from '~/modules/treinamento'
import { useSimulacao } from '~/shared/application/simulacao'
import { painelDe, rotas } from '~/shared/config/rotas'
import type { Perfil } from '~/shared/domain/perfil'
import { ProvedorDeConta } from '~/shared/layout/conta'

/** Só abre para quem entrou com uma conta do perfil da área. */
export function AreaLogada({ perfil }: { perfil: Perfil }) {
  const usuario = useSessao(perfil)
  const { pathname, search } = useLocation()
  if (!usuario)
    return (
      <Navigate
        replace
        to={rotas.login}
        state={{ voltarPara: pathname + search }}
      />
    )
  if (usuario.perfil !== perfil)
    return (
      <Navigate
        replace
        to={painelDe[usuario.perfil]}
      />
    )
  return <AreaDe usuario={usuario} />
}

/** Liga a estrutura das telas logadas à conta, às notificações e ao treinamento. */
function AreaDe({ usuario }: { usuario: Usuario }) {
  const novas = useNaoLidas(usuario.perfil)
  const { abrirAjuda } = useTreino()
  const { sair } = useAcesso()
  const navegar = useNavigate()
  const simulacao = useSimulacao()
  const conta = {
    usuario,
    novas,
    abrirAjuda,
    sair: () =>
      simulacao.ativa
        ? simulacao.sair(rotas.home)
        : sair(undefined, () => navegar(rotas.login)),
  }
  return (
    <ProvedorDeConta value={conta}>
      <Outlet />
    </ProvedorDeConta>
  )
}
