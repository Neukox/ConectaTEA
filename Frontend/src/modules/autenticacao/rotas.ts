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
    {
      path: rotas.novaSenha,
      Component: tela(
        'NovaSenha',
        () => import('./presentation/paginas/NovaSenha'),
      ),
    },
    {
      path: rotas.confirmarEmail,
      Component: tela(
        'ConfirmarEmail',
        () => import('./presentation/paginas/ConfirmarEmail'),
      ),
    },
  ],
}
