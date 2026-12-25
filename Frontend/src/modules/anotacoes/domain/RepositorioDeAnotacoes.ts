import type {
  Anotacao,
  AnotacaoCompartilhada,
  NovaAnotacao,
  ResumoDeAnotacao,
} from './anotacao'

/** O que o profissional consulta e escreve. */
export interface RepositorioDeAnotacoes {
  listar(): Promise<Anotacao[]>
  listarUltimasDaEquipe(): Promise<ResumoDeAnotacao[]>
  criar(anotacao: NovaAnotacao): Promise<Anotacao>
}

/** O que a família consulta. Separado para que ela nunca dependa das anotações privadas. */
export interface RepositorioDeAnotacoesCompartilhadas {
  listarCompartilhadas(): Promise<AnotacaoCompartilhada[]>
  listarUltimasCompartilhadas(): Promise<AnotacaoCompartilhada[]>
}
