import type {
  AvisoDaFamilia,
  Notificacao,
  NotificacaoDaEquipe,
} from './notificacao'

/** Mesmo contrato para os dois perfis; muda só o formato de cada notificação. */
export interface CaixaDeNotificacoes<N extends Notificacao> {
  /** Lidas que a lista não mostra mais, mas ainda entram na contagem. */
  readonly antigas: number
  listar(): Promise<N[]>
  marcarComoLida(id: string): Promise<void>
  marcarTodasComoLidas(): Promise<void>
  limparLidas(): Promise<void>
  /** Volta a caixa a um estado anterior, para o "Desfazer". */
  restaurar(antes: N[]): Promise<void>
}

export interface CaixasDeNotificacoes {
  profissional: CaixaDeNotificacoes<NotificacaoDaEquipe>
  responsavel: CaixaDeNotificacoes<AvisoDaFamilia>
}
