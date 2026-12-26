import type {
  Missao,
  MissaoAnterior,
  ModeloDeMissao,
  NovaMissao,
  Resposta,
} from './missao'

export interface RepositorioDeMissoes {
  /** Missão que a família está fazendo, ou nulo enquanto a equipe não enviou nenhuma. */
  obterAtual(crianca: string): Promise<Missao | null>
  listarAnteriores(crianca: string): Promise<MissaoAnterior[]>
  listarModelos(): Promise<ModeloDeMissao[]>
  /** Registra o dia de hoje; sem resposta, limpa o registro. */
  responderHoje(missao: string, resposta?: Resposta): Promise<void>
  /** Junta um recado aos que já foram enviados nesta missão. */
  deixarRecado(missao: string, texto: string): Promise<void>
  apagarRecado(missao: string, recado: string): Promise<void>
  /** A missão atual passa para as anteriores. */
  enviar(missao: NovaMissao): Promise<Pick<Missao, 'id'>>
}
