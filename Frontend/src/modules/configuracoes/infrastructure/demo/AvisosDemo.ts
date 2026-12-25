import type { AvisosAceitos, EscolhaDeAvisos } from '../../domain/avisos'

export class AvisosDemo implements EscolhaDeAvisos {
  private aceitos: AvisosAceitos = {
    sessoes: true,
    metas: true,
    anotacoes: true,
    novidades: true,
    informativos: true,
  }

  async obter() {
    return this.aceitos
  }

  async mudar(mudanca: Partial<AvisosAceitos>) {
    this.aceitos = { ...this.aceitos, ...mudanca }
  }
}
