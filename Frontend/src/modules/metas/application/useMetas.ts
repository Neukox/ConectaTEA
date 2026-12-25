import { useComando, useConsulta } from '~/shared/application/consultas'
import { criarPorta, usePorta } from '~/shared/application/portas'
import type { Meta, NovaMeta, Situacao } from '../domain/meta'
import type { RepositorioDeMetas } from '../domain/RepositorioDeMetas'

export const portaDeMetas = criarPorta<RepositorioDeMetas>('RepositorioDeMetas')

const CHAVE = ['metas']

export function useMetas(crianca: string) {
  const repositorio = usePorta(portaDeMetas)
  return useConsulta([...CHAVE, 'lista', crianca], () =>
    repositorio.listar(crianca),
  )
}

export function usePrazos(crianca: string) {
  const repositorio = usePorta(portaDeMetas)
  return useConsulta([...CHAVE, 'prazos', crianca], () =>
    repositorio.listarPrazos(crianca),
  )
}

export function useContagemDeMetas() {
  const repositorio = usePorta(portaDeMetas)
  return useConsulta([...CHAVE, 'contagem'], () => repositorio.contarTodas())
}

export function useCriarMeta() {
  const repositorio = usePorta(portaDeMetas)
  return useComando(CHAVE, (meta: NovaMeta) => repositorio.criar(meta))
}

export function useMudarMeta() {
  const repositorio = usePorta(portaDeMetas)
  return useComando(CHAVE, ({ meta, para }: { meta: Meta; para: Situacao }) =>
    repositorio.mudar(meta, para),
  )
}
