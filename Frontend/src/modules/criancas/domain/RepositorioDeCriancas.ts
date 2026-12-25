import type { Crianca, CriancaDaFamilia, NovaCrianca } from './crianca'
import type { FichaDaEquipe, FichaDaFamilia } from './ficha'

/** O que o profissional consulta e cadastra. */
export interface RepositorioDeCriancas {
  listar(): Promise<Crianca[]>
  cadastrar(crianca: NovaCrianca): Promise<Pick<Crianca, 'id'>>
  obterFicha(id: string): Promise<FichaDaEquipe>
}

/** O que a família consulta. */
export interface RepositorioDeCriancasDaFamilia {
  listar(): Promise<CriancaDaFamilia[]>
  obterFicha(id: string): Promise<FichaDaFamilia>
}
