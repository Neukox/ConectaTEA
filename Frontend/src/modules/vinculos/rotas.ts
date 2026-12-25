import { rotas } from '~/shared/config/rotas'
import { tela, type RotasDoModulo } from '~/shared/config/rotasDoModulo'

export const rotasDeVinculos: RotasDoModulo = {
  responsavel: [
    {
      path: rotas.resp.vincular,
      Component: tela(
        'VincularCrianca',
        () => import('./presentation/paginas/VincularCrianca'),
      ),
    },
  ],
}
