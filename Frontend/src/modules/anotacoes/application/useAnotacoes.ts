import { useComando, useConsulta } from '~/shared/application/consultas'
import { criarPorta, usePorta } from '~/shared/application/portas'
import type { NovaAnotacao } from '../domain/anotacao'
import type {
  RepositorioDeAnotacoes,
  RepositorioDeAnotacoesCompartilhadas,
} from '../domain/RepositorioDeAnotacoes'

export const portaDeAnotacoes = criarPorta<RepositorioDeAnotacoes>(
  'RepositorioDeAnotacoes',
)
export const portaDeAnotacoesCompartilhadas =
  criarPorta<RepositorioDeAnotacoesCompartilhadas>(
    'RepositorioDeAnotacoesCompartilhadas',
  )

const CHAVE = ['anotacoes']

export function useAnotacoes() {
  const repositorio = usePorta(portaDeAnotacoes)
  return useConsulta([...CHAVE, 'lista'], () => repositorio.listar())
}

export function useUltimasDaEquipe() {
  const repositorio = usePorta(portaDeAnotacoes)
  return useConsulta([...CHAVE, 'ultimas'], () =>
    repositorio.listarUltimasDaEquipe(),
  )
}

export function useCriarAnotacao() {
  const repositorio = usePorta(portaDeAnotacoes)
  return useComando(CHAVE, (anotacao: NovaAnotacao) =>
    repositorio.criar(anotacao),
  )
}

export function useAnotacoesCompartilhadas() {
  const repositorio = usePorta(portaDeAnotacoesCompartilhadas)
  return useConsulta([...CHAVE, 'compartilhadas'], () =>
    repositorio.listarCompartilhadas(),
  )
}

export function useUltimasCompartilhadas() {
  const repositorio = usePorta(portaDeAnotacoesCompartilhadas)
  return useConsulta([...CHAVE, 'compartilhadas', 'ultimas'], () =>
    repositorio.listarUltimasCompartilhadas(),
  )
}
