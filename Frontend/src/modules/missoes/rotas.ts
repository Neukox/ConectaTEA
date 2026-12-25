import { rotas } from '~/shared/config/rotas'
import { tela, type RotasDoModulo } from '~/shared/config/rotasDoModulo'

export const rotasDeMissoes: RotasDoModulo = {
  profissional: [
    {
      path: rotas.prof.missoes,
      Component: tela(
        'MissoesProfissional',
        () => import('./presentation/paginas/MissoesProfissional'),
      ),
    },
  ],
  responsavel: [
    {
      path: rotas.resp.missao,
      Component: tela(
        'MissaoResponsavel',
        () => import('./presentation/paginas/MissaoResponsavel'),
      ),
    },
  ],
}
