import { rotas } from '~/shared/config/rotas'
import { tela, type RotasDoModulo } from '~/shared/config/rotasDoModulo'

export const rotasDeAutenticacao: RotasDoModulo = {
  publicas: [
    {
      path: rotas.login,
      Component: tela('Login', () => import('./presentation/paginas/Login')),
    },
    {
      path: rotas.registro,
      Component: tela(
        'Registro',
        () => import('./presentation/paginas/Registro'),
      ),
    },
    {
      path: rotas.recuperar,
      Component: tela(
        'Recuperar',
        () => import('./presentation/paginas/Recuperar'),
      ),
    },
  ],
}
