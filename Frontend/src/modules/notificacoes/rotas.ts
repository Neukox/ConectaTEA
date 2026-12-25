import { rotas } from '~/shared/config/rotas'
import { tela, type RotasDoModulo } from '~/shared/config/rotasDoModulo'

export const rotasDeNotificacoes: RotasDoModulo = {
  profissional: [
    {
      path: rotas.prof.notificacoes,
      Component: tela(
        'NotificacoesProfissional',
        () => import('./presentation/paginas/NotificacoesProfissional'),
      ),
    },
  ],
  responsavel: [
    {
      path: rotas.resp.notificacoes,
      Component: tela(
        'NotificacoesResponsavel',
        () => import('./presentation/paginas/NotificacoesResponsavel'),
      ),
    },
  ],
}
