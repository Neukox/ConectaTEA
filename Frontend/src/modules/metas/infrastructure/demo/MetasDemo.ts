import {
  areaDoTema,
  contarMetas,
  type ConteudoDaMeta,
  type Meta,
  type NovaMeta,
  type PassoDaMeta,
  type Situacao,
} from '../../domain/meta'
import type { RepositorioDeMetas } from '../../domain/RepositorioDeMetas'
import {
  metasDeOutrasCriancas,
  metasIniciais,
  passosIniciais,
  prazosIniciais,
} from './dados'

type Mudanca = Omit<PassoDaMeta, 'dia' | 'hora'>

/** O que uma mudança acrescenta à história da meta, do mais novo ao mais antigo. */
function passosEntre(de: Situacao, para: Situacao): Mudanca[] {
  const passos: Mudanca[] = []
  if (para.valor !== de.valor)
    passos.push({ tipo: 'progresso', de: de.valor, ate: para.valor })
  if (para.status === de.status) return passos
  if (para.status === 'Pausada')
    passos.unshift({ tipo: 'pausa', nota: para.motivoDaPausa })
  else if (para.status === 'Concluída') passos.unshift({ tipo: 'conclusao' })
  else
    passos.push({
      tipo: de.status === 'Concluída' ? 'reabertura' : 'retomada',
    })
  return passos
}

export class MetasDemo implements RepositorioDeMetas {
  private metas = metasIniciais
  private passos = passosIniciais

  async listar() {
    return this.metas
  }

  async listarPrazos() {
    return prazosIniciais
  }

  async listarPassos(id: string) {
    return this.passos[id] ?? []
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

  async mudar(meta: Meta, para: Situacao) {
    const { id } = meta
    const novos = passosEntre(meta, para).map((passo) => ({
      ...passo,
      dia: 'Hoje',
      hora: new Date().toLocaleTimeString('pt-BR', {
        hour: '2-digit',
        minute: '2-digit',
      }),
    }))
    this.passos = {
      ...this.passos,
      [id]: [...novos, ...(this.passos[id] ?? [])],
    }
    this.metas = this.metas.map((m) => (m.id === id ? { ...m, ...para } : m))
  }
}
