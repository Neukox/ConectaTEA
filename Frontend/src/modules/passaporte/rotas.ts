import { rotas } from '~/shared/config/rotas'
import { tela, type RotasDoModulo } from '~/shared/config/rotasDoModulo'

export const rotasDePassaporte: RotasDoModulo = {
  publicas: [
    {
      path: `${rotas.passaporte}/:codigo`,
      Component: tela(
        'PassaporteAberto',
        () => import('./presentation/paginas/PassaporteAberto'),
      ),
    },
  ],
  responsavel: [
    {
      path: rotas.resp.passaporte,
      Component: tela(
        'PassaporteResponsavel',
        () => import('./presentation/paginas/PassaporteResponsavel'),
      ),
    },
  ],
}
