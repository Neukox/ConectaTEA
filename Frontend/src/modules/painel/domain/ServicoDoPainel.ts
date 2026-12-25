import type { ResumoDaEquipe, ResumoDaFamilia } from './painel'

export interface ServicoDoPainel {
  obterResumoDaEquipe(): Promise<ResumoDaEquipe>
  obterResumoDaFamilia(): Promise<ResumoDaFamilia>
}
