import { Outlet, useNavigate } from 'react-router'
import { useAcesso, useUsuario } from '~/modules/autenticacao'
import { useNaoLidas } from '~/modules/notificacoes'
import { useTreino } from '~/modules/treinamento'
import { rotas } from '~/shared/config/rotas'
import type { Perfil } from '~/shared/domain/perfil'
import { ProvedorDeConta } from '~/shared/layout/conta'

/** Liga a estrutura das telas logadas à conta, às notificações e ao treinamento. */
export function AreaLogada({ perfil }: { perfil: Perfil }) {
  const usuario = useUsuario(perfil)
  const novas = useNaoLidas(perfil)
  const { abrirAjuda } = useTreino()
  const { sair } = useAcesso()
  const navegar = useNavigate()
  const conta = {
    usuario,
    novas,
    abrirAjuda,
    sair: () => sair(undefined, () => navegar(rotas.login)),
  }
  return (
    <ProvedorDeConta value={conta}>
      <Outlet />
    </ProvedorDeConta>
  )
}
