import type { Arquivo, CriancaArquivada } from '../../domain/Arquivo'
import { criancasIniciais } from './criancas'

/** A equipe e a família veem a mesma criança arquivada. */
export class ArquivoDemo implements Arquivo {
  private arquivadas = new Set<string>()

  async listar(): Promise<CriancaArquivada[]> {
    return criancasIniciais
      .filter(({ id }) => this.arquivadas.has(id))
      .map(({ id, nome, idade, foto }) => ({ id, nome, idade, foto }))
  }

  async arquivar(id: string) {
    this.arquivadas = new Set([...this.arquivadas, id])
  }

  async reativar(id: string) {
    this.arquivadas = new Set([...this.arquivadas].filter((a) => a !== id))
  }

  semArquivadas<C extends { id: string }>(criancas: C[]) {
    return this.arquivadas.size
      ? criancas.filter(({ id }) => !this.arquivadas.has(id))
      : criancas
  }

  aplicarEm<F extends { id: string }>(ficha: F): F {
    return this.arquivadas.has(ficha.id)
      ? { ...ficha, arquivada: true, podeEditar: false, podeReativar: true }
      : ficha
  }
}
