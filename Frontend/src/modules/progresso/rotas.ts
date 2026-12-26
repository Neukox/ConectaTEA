import { rotas } from '~/shared/config/rotas'
import { tela, type RotasDoModulo } from '~/shared/config/rotasDoModulo'

export const rotasDeProgresso: RotasDoModulo = {
  profissional: [
    {
      path: rotas.prof.progresso,
      Component: tela(
        'ProgressoProfissional',
        () => import('./presentation/paginas/ProgressoProfissional'),
      ),
    },
  ],
  responsavel: [
    {
      path: rotas.resp.progresso,
      Component: tela(
        'ProgressoResponsavel',
        () => import('./presentation/paginas/ProgressoResponsavel'),
      ),
    },
  ],
}
