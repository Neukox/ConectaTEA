import type {
  Anotacao,
  AnotacaoArquivada,
  AnotacaoCompartilhada,
  EdicaoDeAnotacao,
  Leitor,
  NovaAnotacao,
  ResumoDeAnotacao,
  VersaoAnterior,
} from './anotacao'

/** O que o profissional consulta e escreve. */
export interface RepositorioDeAnotacoes {
  listar(crianca: string): Promise<Anotacao[]>
  /** Tudo o que a própria pessoa escreveu, da mais nova à mais antiga. */
  listarArquivo(): Promise<AnotacaoArquivada[]>
  listarUltimasDaEquipe(): Promise<ResumoDeAnotacao[]>
  /** Quem lê uma anotação compartilhada; a própria pessoa vem primeiro. */
  listarLeitores(crianca: string): Promise<Leitor[]>
  criar(anotacao: NovaAnotacao): Promise<Pick<Anotacao, 'id'>>
  editar(id: string, edicao: EdicaoDeAnotacao): Promise<void>
  apagar(id: string): Promise<void>
}

/** O que a família consulta. Separado para que ela nunca dependa das anotações privadas. */
export interface RepositorioDeAnotacoesCompartilhadas {
  listarCompartilhadas(crianca: string): Promise<AnotacaoCompartilhada[]>
  listarUltimasCompartilhadas(crianca: string): Promise<AnotacaoCompartilhada[]>
}

/** O que mudou nas anotações compartilhadas. Família e equipe leem do mesmo jeito. */
export interface HistoricoDeAnotacoes {
  /** Da mais recente à mais antiga, sem o texto atual. */
  listarVersoes(id: string): Promise<VersaoAnterior[]>
}
