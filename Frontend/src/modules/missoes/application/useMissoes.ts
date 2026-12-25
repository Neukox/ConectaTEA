import { useComando, useConsulta } from '~/shared/application/consultas'
import { criarPorta, usePorta } from '~/shared/application/portas'
import type { ModeloDeMissao, Resposta } from '../domain/missao'
import type { RepositorioDeMissoes } from '../domain/RepositorioDeMissoes'

export const portaDeMissoes = criarPorta<RepositorioDeMissoes>(
  'RepositorioDeMissoes',
)

const CHAVE = ['missoes']

export function useMissaoAtual() {
  const repositorio = usePorta(portaDeMissoes)
  return useConsulta([...CHAVE, 'atual'], () => repositorio.obterAtual())
}

export function useMissoesAnteriores() {
  const repositorio = usePorta(portaDeMissoes)
  return useConsulta([...CHAVE, 'anteriores'], () =>
    repositorio.listarAnteriores(),
  )
}

export function useModelosDeMissao() {
  const repositorio = usePorta(portaDeMissoes)
  return useConsulta([...CHAVE, 'modelos'], () => repositorio.listarModelos())
}

export function useResponderHoje() {
  const repositorio = usePorta(portaDeMissoes)
  return useComando(CHAVE, (resposta: Resposta | undefined) =>
    repositorio.responderHoje(resposta),
  )
}

export function useDeixarRecado() {
  const repositorio = usePorta(portaDeMissoes)
  return useComando(CHAVE, (recado: string) => repositorio.deixarRecado(recado))
}

export function useEnviarMissao() {
  const repositorio = usePorta(portaDeMissoes)
  return useComando(CHAVE, (modelo: ModeloDeMissao) =>
    repositorio.enviar(modelo),
  )
}
