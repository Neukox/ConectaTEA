import { rotas } from '~/shared/config/rotas'
import { tela, type RotasDoModulo } from '~/shared/config/rotasDoModulo'

export const rotasDeMetas: RotasDoModulo = {
  profissional: [
    {
      path: rotas.prof.metas,
      Component: tela(
        'MetasProfissional',
        () => import('./presentation/paginas/MetasProfissional'),
      ),
    },
  ],
  responsavel: [
    {
      path: rotas.resp.metas,
      Component: tela(
        'MetasResponsavel',
        () => import('./presentation/paginas/MetasResponsavel'),
      ),
    },
  ],
}
