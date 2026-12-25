import { useComando, useConsulta } from '~/shared/application/consultas'
import { criarPorta, usePorta } from '~/shared/application/portas'
import type { Meta, NovaMeta } from '../domain/meta'
import type { RepositorioDeMetas } from '../domain/RepositorioDeMetas'

export const portaDeMetas = criarPorta<RepositorioDeMetas>('RepositorioDeMetas')

const CHAVE = ['metas']

export function useMetas() {
  const repositorio = usePorta(portaDeMetas)
  return useConsulta([...CHAVE, 'lista'], () => repositorio.listar())
}

export function usePrazos() {
  const repositorio = usePorta(portaDeMetas)
  return useConsulta([...CHAVE, 'prazos'], () => repositorio.listarPrazos())
}

export function useContagemDeMetas() {
  const repositorio = usePorta(portaDeMetas)
  return useConsulta([...CHAVE, 'contagem'], () => repositorio.contarTodas())
}

export function useCriarMeta() {
  const repositorio = usePorta(portaDeMetas)
  return useComando(CHAVE, (meta: NovaMeta) => repositorio.criar(meta))
}

export function useAlterarMeta() {
  const repositorio = usePorta(portaDeMetas)
  return useComando(
    CHAVE,
    ({ id, ...mudanca }: Pick<Meta, 'id'> & Partial<Meta>) =>
      repositorio.alterar(id, mudanca),
  )
}
