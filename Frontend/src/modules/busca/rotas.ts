import { rotas } from '~/shared/config/rotas'
import { tela, type RotasDoModulo } from '~/shared/config/rotasDoModulo'

export const rotasDeBusca: RotasDoModulo = {
  profissional: [
    {
      path: rotas.prof.busca,
      Component: tela(
        'BuscaDaEquipe',
        () => import('./presentation/paginas/Busca'),
      ),
    },
  ],
  responsavel: [
    {
      path: rotas.resp.busca,
      Component: tela(
        'BuscaDaFamilia',
        () => import('./presentation/paginas/Busca'),
      ),
    },
  ],
}
