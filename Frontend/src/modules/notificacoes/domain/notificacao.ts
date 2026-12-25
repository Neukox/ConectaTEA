export type Assunto =
  | 'anotacao'
  | 'sessao'
  | 'meta'
  | 'missao'
  | 'passaporte'
  /** A ficha: cadastro e círculo de cuidado. */
  | 'crianca'

interface Notificacao {
  id: string
  dia: string
  hora: string
  lida: boolean
  /** Do que ela trata, para abrir a tela certa. Sem isso, abre as anotações. */
  sobre?: { assunto: Assunto; crianca: string }
}

export type TipoNotificacao =
  | 'nova'
  | 'atualizada'
  | 'visibilidade'
  | 'removida'
  | 'sessao'
  | 'meta'
  | 'equipe'

/** Trechos entre asteriscos aparecem em destaque, nos dois tipos de notificação. */
export interface NotificacaoDaEquipe extends Notificacao {
  tipo: TipoNotificacao
  foto: string
  titulo: string[]
  texto: string[]
}

export type TipoAviso =
  | 'nova'
  | 'atualizada'
  | 'removida'
  | 'compartilhada'
  | 'privada'
  | 'sessao'
  | 'meta'
  | 'equipe'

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
