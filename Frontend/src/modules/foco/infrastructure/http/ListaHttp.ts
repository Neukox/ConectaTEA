import type { Relogio } from '~/shared/domain/relogio'
import type { ClienteHttp } from '~/shared/infrastructure/ClienteHttp'
import { fotoDe, type CriancaCitada } from '~/shared/infrastructure/contrato'
import { chamar } from '~/shared/lib/chamar'
import { idadeEm } from '~/shared/lib/datas'
import type { CriancaEmFoco } from '../../domain/crianca'
import type { ListaDeCriancas } from '../../domain/ListaDeCriancas'

export class ListaHttp implements ListaDeCriancas {
  private readonly api: ClienteHttp
  private readonly relogio: Relogio

  constructor(api: ClienteHttp, relogio: Relogio) {
    this.api = api
    this.relogio = relogio
  }

  async listar() {
    const criancas = await this.api.ler<CriancaCitada[]>('/criancas')
    return criancas.map((crianca): CriancaEmFoco => ({
      id: crianca.id,
      nome: crianca.nome,
      anos: idadeEm(crianca.dataNascimento, this.relogio.hoje()).anos,
      foto: fotoDe(crianca, this.api),
      // A lista da API não traz o gênero, então o nome vai sem artigo.
      ...chamar({ nome: crianca.nome, genero: '' }),
    }))
  }
}
