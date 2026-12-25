import { useConsulta } from '~/shared/application/consultas'
import { criarPorta, usePorta } from '~/shared/application/portas'
import type { RepositorioDeProgresso } from '../domain/RepositorioDeProgresso'

export const portaDeProgresso = criarPorta<RepositorioDeProgresso>(
  'RepositorioDeProgresso',
)

const CHAVE = ['progresso']

/** Sem criança informada, o histórico da criança em destaque. */
export function useHistorico(crianca?: string) {
  const repositorio = usePorta(portaDeProgresso)
  return useConsulta([...CHAVE, 'historico', crianca ?? 'destaque'], () =>
    repositorio.obterHistorico(crianca),
  )
}

export function useResumoDoProgresso() {
  const repositorio = usePorta(portaDeProgresso)
  return useConsulta([...CHAVE, 'resumo'], () => repositorio.obterResumo())
}
