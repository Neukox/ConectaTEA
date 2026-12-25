import type { Historico } from './historico'
import type { ResumoDoProgresso } from './resumo'

export interface RepositorioDeProgresso {
  obterHistorico(): Promise<Historico>
  obterResumo(): Promise<ResumoDoProgresso>
}
