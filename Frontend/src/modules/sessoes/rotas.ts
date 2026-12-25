import { rotas } from '~/shared/config/rotas'
import { tela, type RotasDoModulo } from '~/shared/config/rotasDoModulo'

export const rotasDeSessoes: RotasDoModulo = {
  profissional: [
    {
      path: rotas.prof.sessoes,
      Component: tela(
        'SessoesProfissional',
        () => import('./presentation/paginas/SessoesProfissional'),
      ),
    },
  ],
}
