import type {
  Anotacao,
  AnotacaoCompartilhada,
  Leitor,
  NovaAnotacao,
  ResumoDeAnotacao,
} from './anotacao'

/** O que o profissional consulta e escreve. */
export interface RepositorioDeAnotacoes {
  listar(crianca: string): Promise<Anotacao[]>
  listarUltimasDaEquipe(): Promise<ResumoDeAnotacao[]>
  /** Quem lê uma anotação compartilhada; a própria pessoa vem primeiro. */
  listarLeitores(crianca: string): Promise<Leitor[]>
  criar(anotacao: NovaAnotacao): Promise<Pick<Anotacao, 'id'>>
}

/** O que a família consulta. Separado para que ela nunca dependa das anotações privadas. */
export interface RepositorioDeAnotacoesCompartilhadas {
  listarCompartilhadas(crianca: string): Promise<AnotacaoCompartilhada[]>
  listarUltimasCompartilhadas(crianca: string): Promise<AnotacaoCompartilhada[]>
}
