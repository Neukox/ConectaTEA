import { useConsulta } from '~/shared/application/consultas'
import { criarPorta, usePorta } from '~/shared/application/portas'
import type { RepositorioDeProgresso } from '../domain/RepositorioDeProgresso'

export const portaDeProgresso = criarPorta<RepositorioDeProgresso>(
  'RepositorioDeProgresso',
)

const CHAVE = ['progresso']

export function useHistorico() {
  const repositorio = usePorta(portaDeProgresso)
  return useConsulta([...CHAVE, 'historico'], () =>
    repositorio.obterHistorico(),
  )
}

export function useResumoDoProgresso() {
  const repositorio = usePorta(portaDeProgresso)
  return useConsulta([...CHAVE, 'resumo'], () => repositorio.obterResumo())
}
