import type {
  ConteudoDaMeta,
  ContagemDeMetas,
  Meta,
  NovaMeta,
  PassoDaMeta,
  Prazo,
  Situacao,
} from './meta'

export interface RepositorioDeMetas {
  listar(crianca: string): Promise<Meta[]>
  listarPrazos(crianca: string): Promise<Prazo[]>
  /** Tudo o que aconteceu com a meta, do mais novo ao mais antigo. */
  listarPassos(id: string): Promise<PassoDaMeta[]>
  /** Situação das metas de todas as crianças que a pessoa acompanha. */
  contarTodas(): Promise<ContagemDeMetas>
  criar(meta: NovaMeta): Promise<Meta>
  editar(id: string, conteudo: ConteudoDaMeta): Promise<void>
  /** Leva a meta de como ela está para a nova situação. */
  mudar(meta: Meta, para: Situacao): Promise<void>
}
