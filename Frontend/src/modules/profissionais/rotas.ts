import { rotas } from '~/shared/config/rotas'
import { tela, type RotasDoModulo } from '~/shared/config/rotasDoModulo'

export const rotasDeProfissionais: RotasDoModulo = {
  profissional: [
    {
      path: rotas.prof.rede,
      Component: tela(
        'RedeDeProfissionais',
        () => import('./presentation/paginas/RedeDeProfissionais'),
      ),
    },
  ],
}
