import {
  useComando,
  useConsulta,
  useOcupado,
} from '~/shared/application/consultas'
import { criarPorta, usePorta } from '~/shared/application/portas'
import type { NovaMissao, Resposta } from '../domain/missao'
import type { RepositorioDeMissoes } from '../domain/RepositorioDeMissoes'

export const portaDeMissoes = criarPorta<RepositorioDeMissoes>(
  'RepositorioDeMissoes',
)

const CHAVE = ['missoes']

export function useMissaoAtual(crianca: string) {
  const repositorio = usePorta(portaDeMissoes)
  return useConsulta([...CHAVE, 'atual', crianca], () =>
    repositorio.obterAtual(crianca),
  )
}

export function useMissoesAnteriores(crianca: string) {
  const repositorio = usePorta(portaDeMissoes)
  return useConsulta([...CHAVE, 'anteriores', crianca], () =>
    repositorio.listarAnteriores(crianca),
  )
}

export function useModelosDeMissao() {
  const repositorio = usePorta(portaDeMissoes)
  return useConsulta([...CHAVE, 'modelos'], () => repositorio.listarModelos())
}

export function useResponderHoje(missao: string) {
  const repositorio = usePorta(portaDeMissoes)
  return useComando(CHAVE, (resposta: Resposta | undefined) =>
    repositorio.responderHoje(missao, resposta),
  )
}

export function useDeixarRecado(missao: string) {
  const repositorio = usePorta(portaDeMissoes)
  return useComando(CHAVE, (texto: string) =>
    repositorio.deixarRecado(missao, texto),
  )
}

export function useApagarRecado(missao: string) {
  const repositorio = usePorta(portaDeMissoes)
  return {
    apagar: useComando(CHAVE, (recado: string) =>
      repositorio.apagarRecado(missao, recado),
    ),
    ocupado: useOcupado(CHAVE),
  }
}

export function useEnviarMissao() {
  const repositorio = usePorta(portaDeMissoes)
  return useComando(CHAVE, (missao: NovaMissao) => repositorio.enviar(missao))
}
