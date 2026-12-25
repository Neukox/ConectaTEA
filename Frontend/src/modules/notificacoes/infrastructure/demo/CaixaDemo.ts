import type {
  CaixaDeNotificacoes,
  CaixasDeNotificacoes,
} from '../../domain/CaixaDeNotificacoes'
import type { Notificacao } from '../../domain/notificacao'
import { notificacoesDaEquipe } from './daEquipe'
import { avisosDaFamilia } from './daFamilia'

class CaixaDemo<N extends Notificacao> implements CaixaDeNotificacoes<N> {
  private notificacoes: N[]

  constructor(iniciais: N[]) {
    this.notificacoes = iniciais
  }

  async listar() {
    return this.notificacoes
  }

  async marcarComoLida(id: number) {
    this.notificacoes = this.notificacoes.map((n) =>
      n.id === id ? { ...n, lida: true } : n,
    )
  }

  async marcarTodasComoLidas() {
    this.notificacoes = this.notificacoes.map((n) => ({ ...n, lida: true }))
  }

  async limparLidas() {
    this.notificacoes = this.notificacoes.filter((n) => !n.lida)
  }

  async restaurar(lista: N[]) {
    this.notificacoes = lista
  }
}

export const criarCaixasDemo = (): CaixasDeNotificacoes => ({
  profissional: new CaixaDemo(notificacoesDaEquipe),
  responsavel: new CaixaDemo(avisosDaFamilia),
})
