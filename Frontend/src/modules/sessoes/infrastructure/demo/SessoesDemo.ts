import type { Relogio } from '~/shared/domain/relogio'
import type { RepositorioDeSessoes } from '../../domain/RepositorioDeSessoes'
import { horario, type NovaSessao, type Sessao } from '../../domain/sessao'
import { sessoesDeHoje, sessoesIniciais } from './dados'

export class SessoesDemo implements RepositorioDeSessoes {
  private sessoes = sessoesIniciais
  /** Guardar as canceladas à parte deixa o "Desfazer" devolver a sessão ao mesmo lugar. */
  private readonly canceladas = new Set<number>()
  private readonly relogio: Relogio
  private readonly profissional: Sessao['prof']

  constructor(relogio: Relogio, profissional: Sessao['prof']) {
    this.relogio = relogio
    this.profissional = profissional
  }

  async listar() {
    return this.sessoes.filter((s) => !this.canceladas.has(s.id))
  }

  async listarDeHoje() {
    return sessoesDeHoje
  }

  async agendar({ crianca, data, hora, tipo }: NovaSessao) {
    const sessao: Sessao = {
      id: Date.now(),
      crianca: crianca.nome,
      anos: crianca.anos,
      foto: crianca.foto,
      ...horario(data, hora, this.relogio.hoje()),
      prof: this.profissional,
      tipo,
      status: 'Agendada',
    }
    this.sessoes = [...this.sessoes, sessao]
    return sessao
  }

  async reagendar(id: number, data: string, hora: string) {
    this.alterar(id, horario(data, hora, this.relogio.hoje()))
  }

  async concluir(id: number) {
    this.alterar(id, { status: 'Concluída' })
  }

  async cancelar(id: number) {
    this.canceladas.add(id)
  }

  async restaurar(id: number) {
    this.canceladas.delete(id)
  }

  private alterar(id: number, mudanca: Partial<Sessao>) {
    this.sessoes = this.sessoes.map((s) =>
      s.id === id ? { ...s, ...mudanca } : s,
    )
  }
}
