import { rotas } from '~/shared/config/rotas'
import { tela, type RotasDoModulo } from '~/shared/config/rotasDoModulo'

export const rotasDeConfiguracoes: RotasDoModulo = {
  profissional: [
    {
      path: rotas.prof.configuracoes,
      Component: tela(
        'ConfiguracoesProfissional',
        () => import('./presentation/paginas/ConfiguracoesProfissional'),
      ),
    },
  ],
  responsavel: [
    {
      path: rotas.resp.configuracoes,
      Component: tela(
        'ConfiguracoesResponsavel',
        () => import('./presentation/paginas/ConfiguracoesResponsavel'),
      ),
    },
  ],
}
