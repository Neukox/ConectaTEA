import type {
  CaixaDeNotificacoes,
  CaixasDeNotificacoes,
} from '../../domain/CaixaDeNotificacoes'
import type { Notificacao } from '../../domain/notificacao'
import { notificacoesDaEquipe } from './daEquipe'
import { avisosDaFamilia } from './daFamilia'

class CaixaDemo<N extends Notificacao> implements CaixaDeNotificacoes<N> {
  readonly antigas: number
  private notificacoes: N[]

  constructor(iniciais: N[], antigas = 0) {
    this.antigas = antigas
    this.notificacoes = iniciais
  }

  async listar() {
    return this.notificacoes
  }

  async marcarComoLida(id: string) {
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
  // A sétima notificação da contagem fica fora do recorte da tela de referência.
  profissional: new CaixaDemo(notificacoesDaEquipe, 1),
  responsavel: new CaixaDemo(avisosDaFamilia),
})
