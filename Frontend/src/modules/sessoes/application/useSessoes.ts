import { useComando, useConsulta } from '~/shared/application/consultas'
import { criarPorta, usePorta } from '~/shared/application/portas'
import type { RepositorioDeSessoes } from '../domain/RepositorioDeSessoes'
import type { NovaSessao, Registro } from '../domain/sessao'

export const portaDeSessoes = criarPorta<RepositorioDeSessoes>(
  'RepositorioDeSessoes',
)

const CHAVE = ['sessoes']

export function useSessoes() {
  const repositorio = usePorta(portaDeSessoes)
  return useConsulta([...CHAVE, 'lista'], () => repositorio.listar())
}

export function useSessoesDaCrianca(crianca: string) {
  const repositorio = usePorta(portaDeSessoes)
  return useConsulta([...CHAVE, 'crianca', crianca], () =>
    repositorio.listarDaCrianca(crianca),
  )
}

export function useProximasSessoes() {
  const repositorio = usePorta(portaDeSessoes)
  return useConsulta([...CHAVE, 'proximas'], () => repositorio.listarProximas())
}

export function useAgendarSessao() {
  const repositorio = usePorta(portaDeSessoes)
  return useComando(CHAVE, (sessao: NovaSessao) => repositorio.agendar(sessao))
}

export function useReagendarSessao() {
  const repositorio = usePorta(portaDeSessoes)
  return useComando(
    CHAVE,
    ({ id, data, hora }: { id: string; data: string; hora: string }) =>
      repositorio.reagendar(id, data, hora),
  )
}

export function useConcluirSessao() {
  const repositorio = usePorta(portaDeSessoes)
  return useComando(CHAVE, ({ id, ...registro }: Registro & { id: string }) =>
    repositorio.concluir(id, registro),
  )
}

export function useDesmarcarSessao() {
  const repositorio = usePorta(portaDeSessoes)
  return {
    cancelar: useComando(CHAVE, (id: string) => repositorio.cancelar(id)),
    marcarFalta: useComando(CHAVE, (id: string) => repositorio.marcarFalta(id)),
    restaurar: useComando(CHAVE, (id: string) => repositorio.restaurar(id)),
  }
}
