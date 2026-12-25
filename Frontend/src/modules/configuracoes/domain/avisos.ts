export const ASSUNTOS = [
  'sessoes',
  'metas',
  'anotacoes',
  'novidades',
  'informativos',
] as const
export type Assunto = (typeof ASSUNTOS)[number]

/** O que a pessoa aceita receber, por assunto. */
export type AvisosAceitos = Record<Assunto, boolean>

export interface EscolhaDeAvisos {
  obter(): Promise<AvisosAceitos>
  /** Muda só os assuntos enviados. */
  mudar(mudanca: Partial<AvisosAceitos>): Promise<void>
}
