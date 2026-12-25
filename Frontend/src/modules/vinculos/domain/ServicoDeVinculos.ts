import type { Convite } from './convite'

export interface ServicoDeVinculos {
  /** Convite mais recente enviado para a pessoa. */
  obterConvite(): Promise<Convite>
  vincular(codigo: string): Promise<void>
}
