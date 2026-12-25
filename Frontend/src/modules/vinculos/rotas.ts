import { rotas } from '~/shared/config/rotas'
import { tela, type RotasDoModulo } from '~/shared/config/rotasDoModulo'

export const rotasDeVinculos: RotasDoModulo = {
  publicas: [
    {
      path: rotas.convite,
      Component: tela(
        'AbrirConvite',
        () => import('./presentation/paginas/AbrirConvite'),
      ),
    },
  ],
  profissional: [
    {
      path: rotas.prof.vincular,
      Component: tela(
        'VincularComoProfissional',
        () => import('./presentation/paginas/VincularCrianca'),
      ),
    },
  ],
  responsavel: [
    {
      path: rotas.resp.vincular,
      Component: tela(
        'VincularComoFamilia',
        () => import('./presentation/paginas/VincularCrianca'),
      ),
    },
  ],
}
