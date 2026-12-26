import type { Relogio } from '~/shared/domain/relogio'
import type { RepositorioDeSessoes } from '../../domain/RepositorioDeSessoes'
import { horario, type NovaSessao, type Sessao } from '../../domain/sessao'
import {
  padrao,
  proximasSessoes,
  outrasDoLucas,
  sessoesIniciais,
} from './dados'

export class SessoesDemo implements RepositorioDeSessoes {
  private sessoes = sessoesIniciais
  /** Guardar as canceladas à parte deixa o "Desfazer" devolver a sessão ao mesmo lugar. */
  private readonly canceladas = new Set<string>()
  private readonly relogio: Relogio
  private readonly profissional: Sessao['prof']

  constructor(relogio: Relogio, profissional: Sessao['prof']) {
    this.relogio = relogio
    this.profissional = profissional
  }

  async listar() {
    return this.sessoes.filter((s) => !this.canceladas.has(s.id))
  }

  async listarDaCrianca(crianca: string) {
    return [...(await this.listar()), ...outrasDoLucas].filter(
      ({ criancaId }) => criancaId === crianca,
    )
  }

  async listarProximas() {
    return proximasSessoes
  }

  async agendar({ crianca, data, hora, tipo, online }: NovaSessao) {
    const sessao: Sessao = {
      ...padrao,
      id: String(Date.now()),
      criancaId: crianca.id,
      crianca: crianca.nome,
      anos: crianca.anos,
      foto: crianca.foto,
      ...horario(data, hora, this.relogio.hoje()),
      prof: this.profissional,
      tipo,
      online,
      status: 'Agendada',
    }
    this.sessoes = [...this.sessoes, sessao]
    return sessao
  }

  async reagendar(id: string, data: string, hora: string) {
    this.alterar(id, horario(data, hora, this.relogio.hoje()))
  }

  async concluir(id: string) {
    this.alterar(id, { status: 'Concluída' })
  }

  async marcarFalta(id: string) {
    this.alterar(id, { status: 'Faltou' })
  }

  async cancelar(id: string) {
    this.canceladas.add(id)
  }

  async restaurar(id: string) {
    if (!this.canceladas.delete(id)) this.alterar(id, { status: 'Agendada' })
  }

  private alterar(id: string, mudanca: Partial<Sessao>) {
    this.sessoes = this.sessoes.map((s) =>
      s.id === id ? { ...s, ...mudanca } : s,
    )
  }
}
