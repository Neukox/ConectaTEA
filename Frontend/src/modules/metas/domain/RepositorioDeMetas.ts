import type {
  ConteudoDaMeta,
  ContagemDeMetas,
  Meta,
  NovaMeta,
  Prazo,
  Situacao,
} from './meta'

export interface RepositorioDeMetas {
  listar(crianca: string): Promise<Meta[]>
  listarPrazos(crianca: string): Promise<Prazo[]>
  /** Situação das metas de todas as crianças que a pessoa acompanha. */
  contarTodas(): Promise<ContagemDeMetas>
  criar(meta: NovaMeta): Promise<Meta>
  editar(id: string, conteudo: ConteudoDaMeta): Promise<void>
  /** Leva a meta de como ela está para a nova situação. */
  mudar(meta: Meta, para: Situacao): Promise<void>
}
