import {
  areaDoTema,
  contarMetas,
  type ConteudoDaMeta,
  type Meta,
  type NovaMeta,
  type Situacao,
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
      id: String(Date.now()),
      titulo,
      texto: [texto],
      area: areaDoTema[tema],
      tema,
      status: 'Em andamento',
      prazo,
      valor: 0,
      podeEditar: true,
    }
    this.metas = [meta, ...this.metas]
    return meta
  }

  async editar(id: string, { titulo, texto, tema, prazo }: ConteudoDaMeta) {
    const conteudo = {
      titulo,
      texto: [texto],
      tema,
      area: areaDoTema[tema],
      prazo,
    }
    this.metas = this.metas.map((m) =>
      m.id === id ? { ...m, ...conteudo } : m,
    )
  }

  async mudar({ id }: Meta, para: Situacao) {
    this.metas = this.metas.map((m) => (m.id === id ? { ...m, ...para } : m))
  }
}
