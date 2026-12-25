import type { ContagemDeMetas, Meta, NovaMeta, Prazo } from './meta'

export interface RepositorioDeMetas {
  listar(): Promise<Meta[]>
  listarPrazos(): Promise<Prazo[]>
  /** Situação das metas de todas as crianças que a pessoa acompanha. */
  contarTodas(): Promise<ContagemDeMetas>
  criar(meta: NovaMeta): Promise<Meta>
  alterar(id: number, mudanca: Partial<Meta>): Promise<void>
}
