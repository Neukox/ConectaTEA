/**
 * Leituras do Capi. Cada frase nasce de uma regra aplicada aos números do gráfico: descreve o que
 * foi registrado e nunca diagnostica, prevê ou aponta causas.
 */
export interface Foco {
  /** Nome da habilidade ou da situação em destaque. */
  serie?: string
  /** Posição do mês em destaque, contando a partir do primeiro mês mostrado. */
  mes?: number
}
export interface Frase {
  texto: string
  foco: Foco
}
export interface Leitura {
  id: string
  pergunta: string
  frases: Frase[]
}

/** O que o Capi lê em voz alta. Mudar este texto pede uma gravação nova. */
export const textoDaLeitura = (l: Leitura) =>
  [l.pergunta, ...l.frases.map((f) => f.texto)].join(' ')
