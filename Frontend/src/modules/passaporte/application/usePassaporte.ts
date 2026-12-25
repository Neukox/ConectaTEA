import { useComando, useConsulta } from '~/shared/application/consultas'
import { criarPorta, usePorta } from '~/shared/application/portas'
import type { Destino, IdSecao, MudancaDeSecao } from '../domain/passaporte'
import type {
  LeitorDePassaporte,
  RepositorioDeLinks,
  RepositorioDePassaporte,
} from '../domain/RepositorioDePassaporte'

export const portaDePassaporte = criarPorta<RepositorioDePassaporte>(
  'RepositorioDePassaporte',
)
export const portaDeLinks = criarPorta<RepositorioDeLinks>('RepositorioDeLinks')
export const portaDoLeitorDePassaporte =
  criarPorta<LeitorDePassaporte>('LeitorDePassaporte')

const SECOES = ['passaporte', 'secoes']
const LINKS = ['passaporte', 'links']

export function usePassaporte(crianca: string) {
  const repositorio = usePorta(portaDePassaporte)
  return useConsulta([...SECOES, crianca], () =>
    repositorio.listarSecoes(crianca),
  )
}

export function useMudarSecao(crianca: string, id: IdSecao) {
  const repositorio = usePorta(portaDePassaporte)
  return useComando(SECOES, (mudanca: MudancaDeSecao) =>
    repositorio.mudarSecao(crianca, id, mudanca),
  )
}

export function useLinks(crianca: string) {
  const repositorio = usePorta(portaDeLinks)
  return {
    links: useConsulta([...LINKS, crianca], () => repositorio.listar(crianca)),
    encerrar: useComando(LINKS, (id: string) =>
      repositorio.encerrar(crianca, id),
    ),
    reativar: useComando(LINKS, (id: string) =>
      repositorio.reativar(crianca, id),
    ),
  }
}

export function useCriarLink(crianca: string) {
  const repositorio = usePorta(portaDeLinks)
  return useComando(
    LINKS,
    ({ destino, dias }: { destino: Destino; dias: number }) =>
      repositorio.criar(crianca, destino, dias),
  )
}

/** O passaporte como abre para quem recebeu o link. */
export function usePassaporteAberto(codigo: string) {
  const leitor = usePorta(portaDoLeitorDePassaporte)
  return useConsulta(['passaporte', 'aberto', codigo], () =>
    leitor.abrir(codigo),
  )
}
