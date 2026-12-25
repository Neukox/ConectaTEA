interface Notificacao {
  id: number
  dia: string
  hora: string
  lida: boolean
}

export type TipoNotificacao =
  'nova' | 'atualizada' | 'visibilidade' | 'removida' | 'sessao' | 'equipe'

/** Trechos entre asteriscos aparecem em destaque, nos dois tipos de notificação. */
export interface NotificacaoDaEquipe extends Notificacao {
  tipo: TipoNotificacao
  foto: string
  titulo: string[]
  texto: string[]
}

export type TipoAviso =
  'nova' | 'atualizada' | 'removida' | 'compartilhada' | 'privada'

export interface AvisoDaFamilia extends Notificacao {
  tipo: TipoAviso
  titulo: string
  texto: string[]
  nota?: string
}

export const contarNaoLidas = (
  lista: ReadonlyArray<Pick<Notificacao, 'lida'>>,
) => lista.filter((n) => !n.lida).length

export type { Notificacao }
