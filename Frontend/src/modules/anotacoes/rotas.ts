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
    {
      path: rotas.prof.arquivoDeAnotacoes,
      Component: tela(
        'ArquivoDeAnotacoes',
        () => import('./presentation/paginas/ArquivoDeAnotacoes'),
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
