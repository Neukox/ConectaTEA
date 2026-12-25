import lucas from '~/assets/avatar/lucas.webp'
import type {
  LeitorDePassaporte,
  RepositorioDeLinks,
  RepositorioDePassaporte,
} from '../../domain/RepositorioDePassaporte'
import { LUCAS } from './PassaporteDemo'

/** Abre o mesmo passaporte que a família está montando nesta página. */
export class LeitorDemo implements LeitorDePassaporte {
  private readonly links: RepositorioDeLinks
  private readonly passaporte: RepositorioDePassaporte

  constructor(links: RepositorioDeLinks, passaporte: RepositorioDePassaporte) {
    this.links = links
    this.passaporte = passaporte
  }

  async abrir(codigo: string) {
    const links = await this.links.listar(LUCAS)
    const link = links.find((l) => l.codigo === codigo)
    if (!link) return null
    return {
      o: 'o Lucas',
      do: 'do Lucas',
      anos: 8,
      foto: lucas,
      secoes: await this.passaporte.listarSecoes(LUCAS),
      aviso:
        'Compartilhado por Mariana, mãe do Lucas. Use só para cuidar dele e não repasse.',
      ate: link.ate,
    }
  }
}
