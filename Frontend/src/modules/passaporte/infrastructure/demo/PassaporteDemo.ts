import type { IdSecao, MudancaDeSecao } from '../../domain/passaporte'
import type { RepositorioDePassaporte } from '../../domain/RepositorioDePassaporte'
import { secoesIniciais } from './dados'

export class PassaporteDemo implements RepositorioDePassaporte {
  private secoes = secoesIniciais

  async listarSecoes() {
    return this.secoes
  }

  async mudarSecao(id: IdSecao, mudanca: MudancaDeSecao) {
    this.secoes = this.secoes.map((s) =>
      s.id === id ? { ...s, ...mudanca } : s,
    )
  }
}
