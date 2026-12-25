import { useComando, useConsulta } from '~/shared/application/consultas'
import { criarPorta, usePorta } from '~/shared/application/portas'
import type { EditorDeCadastro, MudancaNoCadastro } from '../domain/cadastro'
import type { NovaCrianca } from '../domain/crianca'
import type {
  RepositorioDeCriancas,
  RepositorioDeCriancasDaFamilia,
} from '../domain/RepositorioDeCriancas'

export const portaDeCriancas = criarPorta<RepositorioDeCriancas>(
  'RepositorioDeCriancas',
)
export const portaDeCriancasDaFamilia =
  criarPorta<RepositorioDeCriancasDaFamilia>('RepositorioDeCriancasDaFamilia')

export const portaDoCadastro = criarPorta<EditorDeCadastro>('EditorDeCadastro')

const CRIANCAS = ['criancas']
const EQUIPE = [...CRIANCAS, 'equipe']
const FAMILIA = [...CRIANCAS, 'familia']

export function useCriancas() {
  const repositorio = usePorta(portaDeCriancas)
  return useConsulta([...EQUIPE, 'lista'], () => repositorio.listar())
}

export function useCadastrarCrianca() {
  const repositorio = usePorta(portaDeCriancas)
  return useComando(CRIANCAS, (crianca: NovaCrianca) =>
    repositorio.cadastrar(crianca),
  )
}

export function useFichaDaEquipe(id: string) {
  const repositorio = usePorta(portaDeCriancas)
  return useConsulta([...EQUIPE, 'ficha', id], () => repositorio.obterFicha(id))
}

export function useMinhasCriancas() {
  const repositorio = usePorta(portaDeCriancasDaFamilia)
  return useConsulta([...FAMILIA, 'lista'], () => repositorio.listar())
}

export function useFichaDaFamilia(id: string) {
  const repositorio = usePorta(portaDeCriancasDaFamilia)
  return useConsulta([...FAMILIA, 'ficha', id], () =>
    repositorio.obterFicha(id),
  )
}

export function useFotoDaCrianca(id: string) {
  const editor = usePorta(portaDoCadastro)
  return {
    trocar: useComando(CRIANCAS, (foto: File) => editor.trocarFoto(id, foto)),
    remover: useComando(CRIANCAS, () => editor.removerFoto(id)),
  }
}

/** O cadastro aberto para edição. */
export function useCadastro(id: string) {
  const editor = usePorta(portaDoCadastro)
  return {
    aberto: useConsulta([...CRIANCAS, 'cadastro', id], () => editor.abrir(id)),
    salvar: useComando(CRIANCAS, (mudanca: MudancaNoCadastro) =>
      editor.salvar(id, mudanca),
    ),
  }
}
