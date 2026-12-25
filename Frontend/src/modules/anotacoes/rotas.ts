import { rotas } from '~/shared/config/rotas'
import { tela, type RotasDoModulo } from '~/shared/config/rotasDoModulo'

export const rotasDeAnotacoes: RotasDoModulo = {
  profissional: [
    {
      path: rotas.prof.anotacoes,
      Component: tela(
        'AnotacoesProfissional',
        () => import('./presentation/paginas/AnotacoesProfissional'),
      ),
    },
  ],
  responsavel: [
    {
      path: rotas.resp.anotacoes,
      Component: tela(
        'AnotacoesResponsavel',
        () => import('./presentation/paginas/AnotacoesResponsavel'),
      ),
    },
  ],
}
