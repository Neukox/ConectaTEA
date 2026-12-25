import { useComando, useConsulta } from '~/shared/application/consultas'
import { criarPorta, usePorta } from '~/shared/application/portas'
import type { RepositorioDeSessoes } from '../domain/RepositorioDeSessoes'
import type { NovaSessao } from '../domain/sessao'

export const portaDeSessoes = criarPorta<RepositorioDeSessoes>(
  'RepositorioDeSessoes',
)

const CHAVE = ['sessoes']

export function useSessoes() {
  const repositorio = usePorta(portaDeSessoes)
  return useConsulta([...CHAVE, 'lista'], () => repositorio.listar())
}

export function useSessoesDeHoje() {
  const repositorio = usePorta(portaDeSessoes)
  return useConsulta([...CHAVE, 'hoje'], () => repositorio.listarDeHoje())
}

export function useAgendarSessao() {
  const repositorio = usePorta(portaDeSessoes)
  return useComando(CHAVE, (sessao: NovaSessao) => repositorio.agendar(sessao))
}

export function useReagendarSessao() {
  const repositorio = usePorta(portaDeSessoes)
  return useComando(
    CHAVE,
    ({ id, data, hora }: { id: number; data: string; hora: string }) =>
      repositorio.reagendar(id, data, hora),
  )
}

export function useConcluirSessao() {
  const repositorio = usePorta(portaDeSessoes)
  return useComando(CHAVE, (id: number) => repositorio.concluir(id))
}

export function useCancelarSessao() {
  const repositorio = usePorta(portaDeSessoes)
  return {
    cancelar: useComando(CHAVE, (id: number) => repositorio.cancelar(id)),
    restaurar: useComando(CHAVE, (id: number) => repositorio.restaurar(id)),
  }
}
