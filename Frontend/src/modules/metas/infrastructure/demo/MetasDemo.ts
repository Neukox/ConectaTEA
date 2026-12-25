import { emData } from '~/shared/lib/datas'
import {
  areaDoTema,
  contarMetas,
  type Meta,
  type NovaMeta,
} from '../../domain/meta'
import type { RepositorioDeMetas } from '../../domain/RepositorioDeMetas'
import { metasDeOutrasCriancas, metasIniciais, prazosIniciais } from './dados'

export class MetasDemo implements RepositorioDeMetas {
  private metas = metasIniciais

  async listar() {
    return this.metas
  }

  async listarPrazos() {
    return prazosIniciais
  }

  async contarTodas() {
    return contarMetas(this.metas, metasDeOutrasCriancas)
  }

  async criar({ titulo, texto, tema, prazo }: NovaMeta) {
    const meta: Meta = {
      id: Date.now(),
      titulo,
      texto: [texto],
      area: areaDoTema[tema],
      tema,
      status: 'Em andamento',
      prazo: emData(prazo).toLocaleDateString('pt-BR', {
        day: '2-digit',
        month: 'short',
        year: 'numeric',
      }),
      valor: 0,
    }
    this.metas = [meta, ...this.metas]
    return meta
  }

  async alterar(id: number, mudanca: Partial<Meta>) {
    this.metas = this.metas.map((m) => (m.id === id ? { ...m, ...mudanca } : m))
  }
}
