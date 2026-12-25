import type { Historico } from './historico'
import type { ResumoDoProgresso } from './resumo'

export interface RepositorioDeProgresso {
  /** Sem habilidades quando a equipe ainda não mediu nenhuma. */
  obterHistorico(crianca: string): Promise<Historico>
  obterResumo(crianca: string): Promise<ResumoDoProgresso>
}
