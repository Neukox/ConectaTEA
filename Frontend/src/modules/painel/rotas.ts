import { rotas } from '~/shared/config/rotas'
import { tela, type RotasDoModulo } from '~/shared/config/rotasDoModulo'

export const rotasDePainel: RotasDoModulo = {
  profissional: [
    {
      path: rotas.prof.dashboard,
      Component: tela(
        'DashboardProfissional',
        () => import('./presentation/paginas/DashboardProfissional'),
      ),
    },
  ],
  responsavel: [
    {
      path: rotas.resp.dashboard,
      Component: tela(
        'DashboardResponsavel',
        () => import('./presentation/paginas/DashboardResponsavel'),
      ),
    },
  ],
}
