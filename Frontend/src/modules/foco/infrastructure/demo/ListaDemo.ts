import anotacoes from '~/assets/avatar/lucas-anotacoes.webp'
import compartilhadas from '~/assets/avatar/lucas-compart.webp'
import metas from '~/assets/avatar/lucas-metas.webp'
import painel from '~/assets/avatar/lucas-resp.webp'
import passaporte from '~/assets/avatar/lucas.webp'
import progresso from '~/assets/avatar/lucas-progresso.webp'
import { chamar } from '~/shared/lib/chamar'
import type { CriancaEmFoco } from '../../domain/crianca'
import type { ListaDeCriancas } from '../../domain/ListaDeCriancas'

const lucas: CriancaEmFoco = {
  id: 'lucas-silva',
  nome: 'Lucas Silva',
  anos: 8,
  foto: progresso,
  ...chamar({ nome: 'Lucas Silva', genero: 'Masculino' }),
  nivel: 'TEA Nível 1',
  desde: 'jan/2025',
  retratos: { anotacoes, compartilhadas, metas, painel, passaporte, progresso },
}

/** Só o Lucas tem metas, missões e medições de exemplo. */
export class ListaDemo implements ListaDeCriancas {
  async listar() {
    return [lucas]
  }
}
