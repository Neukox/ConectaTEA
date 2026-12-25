export {
  portaDeAnotacoes,
  portaDeAnotacoesCompartilhadas,
  portaDoHistorico,
  useCriarAnotacao,
  useUltimasCompartilhadas,
  useUltimasDaEquipe,
} from './application/useAnotacoes'
export { MINIMO_DE_LETRAS } from './domain/anotacao'
export type { Visibilidade } from './domain/anotacao'
export type {
  RepositorioDeAnotacoes,
  RepositorioDeAnotacoesCompartilhadas,
} from './domain/RepositorioDeAnotacoes'
export { QuemVe } from './presentation/componentes/QuemVe'
export { rotasDeAnotacoes } from './rotas'
