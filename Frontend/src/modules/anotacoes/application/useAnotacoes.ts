import {
  useComando,
  useConsulta,
  useConsultaSolta,
  useOcupado,
} from '~/shared/application/consultas'
import { criarPorta, usePorta } from '~/shared/application/portas'
import type { EdicaoDeAnotacao, NovaAnotacao } from '../domain/anotacao'
import type {
  HistoricoDeAnotacoes,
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
export const portaDoHistorico = criarPorta<HistoricoDeAnotacoes>(
  'HistoricoDeAnotacoes',
)

const CHAVE = ['anotacoes']

export function useAnotacoes(crianca: string) {
  const repositorio = usePorta(portaDeAnotacoes)
  return useConsulta([...CHAVE, 'lista', crianca], () =>
    repositorio.listar(crianca),
  )
}

export function useArquivo() {
  const repositorio = usePorta(portaDeAnotacoes)
  return useConsulta([...CHAVE, 'arquivo'], () => repositorio.listarArquivo())
}

export function useVersoes(id: string) {
  const historico = usePorta(portaDoHistorico)
  return useConsultaSolta(
    [...CHAVE, 'versoes', id],
    () => historico.listarVersoes(id),
    true,
  )
}

export function useUltimasDaEquipe() {
  const repositorio = usePorta(portaDeAnotacoes)
  return useConsulta([...CHAVE, 'ultimas'], () =>
    repositorio.listarUltimasDaEquipe(),
  )
}

export function useLeitores(crianca: string) {
  const repositorio = usePorta(portaDeAnotacoes)
  return useConsulta(['criancas', 'leitores', crianca], () =>
    repositorio.listarLeitores(crianca),
  )
}

export function useCriarAnotacao() {
  const repositorio = usePorta(portaDeAnotacoes)
  return useComando(CHAVE, (anotacao: NovaAnotacao) =>
    repositorio.criar(anotacao),
  )
}

export function useMudarAnotacao(id: string) {
  const repositorio = usePorta(portaDeAnotacoes)
  return {
    editar: useComando(CHAVE, (edicao: EdicaoDeAnotacao) =>
      repositorio.editar(id, edicao),
    ),
    apagar: useComando(CHAVE, () => repositorio.apagar(id)),
    ocupado: useOcupado(CHAVE),
  }
}

export function useAnotacoesCompartilhadas(crianca: string) {
  const repositorio = usePorta(portaDeAnotacoesCompartilhadas)
  return useConsulta([...CHAVE, 'compartilhadas', crianca], () =>
    repositorio.listarCompartilhadas(crianca),
  )
}

export function useUltimasCompartilhadas(crianca: string) {
  const repositorio = usePorta(portaDeAnotacoesCompartilhadas)
  return useConsulta([...CHAVE, 'compartilhadas', crianca, 'ultimas'], () =>
    repositorio.listarUltimasCompartilhadas(crianca),
  )
}
