import { rotas } from '~/shared/config/rotas'
import { tela, type RotasDoModulo } from '~/shared/config/rotasDoModulo'

export const rotasDeSite: RotasDoModulo = {
  publicas: [
    {
      path: rotas.home,
      Component: tela('Home', () => import('./presentation/paginas/Home')),
    },
    {
      path: rotas.homeAmpliada,
      Component: tela(
        'HomeAmpliada',
        () => import('./presentation/paginas/HomeAmpliada'),
      ),
    },
  ],
}
