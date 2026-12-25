import type {
  AvisoDaFamilia,
  Notificacao,
  NotificacaoDaEquipe,
} from './notificacao'

/** Mesmo contrato para os dois perfis; muda só o formato de cada notificação. */
export interface CaixaDeNotificacoes<N extends Notificacao> {
  listar(): Promise<N[]>
  marcarComoLida(id: number): Promise<void>
  marcarTodasComoLidas(): Promise<void>
  limparLidas(): Promise<void>
  /** Volta a caixa a um estado anterior, para o "Desfazer". */
  restaurar(lista: N[]): Promise<void>
}

export interface CaixasDeNotificacoes {
  profissional: CaixaDeNotificacoes<NotificacaoDaEquipe>
  responsavel: CaixaDeNotificacoes<AvisoDaFamilia>
}
