import type { HistoricoMensal, MesAtual } from './historico'
import type { ResumoDoProgresso } from './resumo'

export interface RepositorioDeProgresso {
  /** Sem habilidades quando a equipe ainda não mediu nenhuma. */
  obterHistorico(crianca: string): Promise<HistoricoMensal>
  /** Do primeiro dia do mês até hoje. */
  obterMesAtual(crianca: string): Promise<MesAtual>
  obterResumo(crianca: string): Promise<ResumoDoProgresso>
}
