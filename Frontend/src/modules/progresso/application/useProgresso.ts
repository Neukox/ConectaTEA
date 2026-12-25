import { useConsulta } from '~/shared/application/consultas'
import { criarPorta, usePorta } from '~/shared/application/portas'
import type { RepositorioDeProgresso } from '../domain/RepositorioDeProgresso'

export const portaDeProgresso = criarPorta<RepositorioDeProgresso>(
  'RepositorioDeProgresso',
)

const CHAVE = ['progresso']

export function useHistorico(crianca: string) {
  const repositorio = usePorta(portaDeProgresso)
  return useConsulta([...CHAVE, 'historico', crianca], () =>
    repositorio.obterHistorico(crianca),
  )
}

export function useResumoDoProgresso(crianca: string) {
  const repositorio = usePorta(portaDeProgresso)
  return useConsulta([...CHAVE, 'resumo', crianca], () =>
    repositorio.obterResumo(crianca),
  )
}
