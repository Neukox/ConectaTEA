import { useComando, useConsulta } from '~/shared/application/consultas'
import { criarPorta, usePorta } from '~/shared/application/portas'
import type { Destino, IdSecao, MudancaDeSecao } from '../domain/passaporte'
import type {
  RepositorioDeLinks,
  RepositorioDePassaporte,
} from '../domain/RepositorioDePassaporte'

export const portaDePassaporte = criarPorta<RepositorioDePassaporte>(
  'RepositorioDePassaporte',
)
export const portaDeLinks = criarPorta<RepositorioDeLinks>('RepositorioDeLinks')

const SECOES = ['passaporte', 'secoes']
const LINKS = ['passaporte', 'links']

/** Sem criança informada, o passaporte da criança em destaque da família. */
export function usePassaporte(crianca?: string) {
  const repositorio = usePorta(portaDePassaporte)
  return useConsulta([...SECOES, crianca ?? 'destaque'], () =>
    repositorio.listarSecoes(crianca),
  )
}

export function useMudarSecao(id: IdSecao) {
  const repositorio = usePorta(portaDePassaporte)
  return useComando(SECOES, (mudanca: MudancaDeSecao) =>
    repositorio.mudarSecao(id, mudanca),
  )
}

export function useLinks() {
  const repositorio = usePorta(portaDeLinks)
  return {
    links: useConsulta(LINKS, () => repositorio.listar()),
    encerrar: useComando(LINKS, (codigo: string) =>
      repositorio.encerrar(codigo),
    ),
    reativar: useComando(LINKS, (codigo: string) =>
      repositorio.reativar(codigo),
    ),
  }
}

export function useCriarLink() {
  const repositorio = usePorta(portaDeLinks)
  return useComando(
    LINKS,
    ({ destino, dias }: { destino: Destino; dias: number }) =>
      repositorio.criar(destino, dias),
  )
}
