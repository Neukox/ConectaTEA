import { useConsulta } from '~/shared/application/consultas'
import { criarPorta, usePorta } from '~/shared/application/portas'
import { comparar, recortar, type Periodo } from '../domain/historico'
import type { RepositorioDeProgresso } from '../domain/RepositorioDeProgresso'

export const portaDeProgresso = criarPorta<RepositorioDeProgresso>(
  'RepositorioDeProgresso',
)

const CHAVE = ['progresso']
/** O gráfico acompanha os registros da equipe com a tela aberta. */
const AO_VIVO = { aCadaSegundos: 15 }

export function useHistorico(crianca: string) {
  const repositorio = usePorta(portaDeProgresso)
  return useConsulta(
    [...CHAVE, 'historico', crianca],
    () => repositorio.obterHistorico(crianca),
    AO_VIVO,
  )
}

/**
 * O histórico no período escolhido. Sem escolha, começa nos últimos 3 meses ou, enquanto não há
 * dois meses para comparar, no mês atual.
 */
export function useHistoricoNoPeriodo(crianca: string, escolhido?: Periodo) {
  const repositorio = usePorta(portaDeProgresso)
  const completo = useHistorico(crianca)
  const mesAtual = useConsulta(
    [...CHAVE, 'mes-atual', crianca],
    () => repositorio.obterMesAtual(crianca),
    AO_VIVO,
  )
  const periodo = escolhido ?? (comparar(completo) ? 3 : 'mes')
  return {
    periodo,
    completo,
    historico: periodo === 'mes' ? mesAtual : recortar(completo, periodo),
  }
}

export function useResumoDoProgresso(crianca: string) {
  const repositorio = usePorta(portaDeProgresso)
  return useConsulta(
    [...CHAVE, 'resumo', crianca],
    () => repositorio.obterResumo(crianca),
    AO_VIVO,
  )
}
