import type { Missao, MissaoAnterior, ModeloDeMissao, Resposta } from './missao'

export interface RepositorioDeMissoes {
  /** Missão desta semana. */
  obterAtual(): Promise<Missao>
  listarAnteriores(): Promise<MissaoAnterior[]>
  listarModelos(): Promise<ModeloDeMissao[]>
  /** Registra o dia de hoje; sem resposta, limpa o registro. */
  responderHoje(resposta?: Resposta): Promise<void>
  deixarRecado(recado: string): Promise<void>
  /** A missão atual passa para as anteriores. */
  enviar(modelo: ModeloDeMissao): Promise<Missao>
}
