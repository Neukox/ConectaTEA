import type { ResumoDaEquipe, ResumoDaFamilia } from './painel'

export interface ServicoDoPainel {
  obterResumoDaEquipe(): Promise<ResumoDaEquipe>
  obterResumoDaFamilia(crianca: string): Promise<ResumoDaFamilia>
}
