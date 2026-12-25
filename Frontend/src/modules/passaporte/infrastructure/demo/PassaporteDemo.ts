import type { IdSecao, MudancaDeSecao } from '../../domain/passaporte'
import type { RepositorioDePassaporte } from '../../domain/RepositorioDePassaporte'
import { secoesIniciais } from './dados'

const LUCAS = 'lucas-silva'

export class PassaporteDemo implements RepositorioDePassaporte {
  private secoes = secoesIniciais

  async listarSecoes(crianca = LUCAS) {
    return crianca === LUCAS ? this.secoes : []
  }

  async mudarSecao(id: IdSecao, mudanca: MudancaDeSecao) {
    this.secoes = this.secoes.map((s) =>
      s.id === id ? { ...s, ...mudanca } : s,
    )
  }
}
