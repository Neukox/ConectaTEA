import type { ClienteHttp } from '~/shared/infrastructure/ClienteHttp'
import type { AvisosAceitos, EscolhaDeAvisos } from '../../domain/avisos'

const CAMINHO = '/users/me/notificacoes'

/** A API usa os mesmos nomes de assunto. */
export class AvisosHttp implements EscolhaDeAvisos {
  private readonly api: ClienteHttp

  constructor(api: ClienteHttp) {
    this.api = api
  }

  obter() {
    return this.api.ler<AvisosAceitos>(CAMINHO)
  }

  async mudar(mudanca: Partial<AvisosAceitos>) {
    await this.api.alterar('PATCH', CAMINHO, mudanca)
  }
}
