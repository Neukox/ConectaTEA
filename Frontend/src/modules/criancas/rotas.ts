import { rotas } from '~/shared/config/rotas'
import { tela, type RotasDoModulo } from '~/shared/config/rotasDoModulo'

export const rotasDeCriancas: RotasDoModulo = {
  profissional: [
    {
      path: rotas.prof.criancas,
      Component: tela(
        'CriancasProfissional',
        () => import('./presentation/paginas/CriancasProfissional'),
      ),
    },
    {
      path: `${rotas.prof.criancas}/:crianca`,
      Component: tela(
        'DetalheCriancaProfissional',
        () => import('./presentation/paginas/DetalheCriancaProfissional'),
      ),
    },
  ],
  responsavel: [
    {
      path: rotas.resp.criancas,
      Component: tela(
        'MinhasCriancas',
        () => import('./presentation/paginas/MinhasCriancas'),
      ),
    },
    {
      path: `${rotas.resp.criancas}/:crianca`,
      Component: tela(
        'DetalheCriancaResponsavel',
        () => import('./presentation/paginas/DetalheCriancaResponsavel'),
      ),
    },
  ],
}
