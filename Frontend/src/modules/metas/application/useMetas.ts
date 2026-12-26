import {
  useComando,
  useConsulta,
  useConsultaSolta,
} from '~/shared/application/consultas'
import { criarPorta, usePorta } from '~/shared/application/portas'
import type { ConteudoDaMeta, Meta, NovaMeta, Situacao } from '../domain/meta'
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

export function usePassosDaMeta(id: string) {
  const repositorio = usePorta(portaDeMetas)
  return useConsultaSolta(
    [...CHAVE, 'passos', id],
    () => repositorio.listarPassos(id),
    true,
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

export function useEditarMeta(id: string) {
  const repositorio = usePorta(portaDeMetas)
  return useComando(CHAVE, (conteudo: ConteudoDaMeta) =>
    repositorio.editar(id, conteudo),
  )
}

export function useMudarMeta() {
  const repositorio = usePorta(portaDeMetas)
  return useComando(CHAVE, ({ meta, para }: { meta: Meta; para: Situacao }) =>
    repositorio.mudar(meta, para),
  )
}
