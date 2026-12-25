/** Quantos meses a pessoa quer ver. */
export type Periodo = 3 | 6

export interface Habilidade {
  nome: string
  /** Nome dentro de uma frase, com artigo. */
  comArtigo: string
  plural?: boolean
  /** Percentual em cada mês, na ordem de `Historico.meses`. */
  valores: number[]
}

/** Medições mês a mês. Os gráficos e as leituras do Capi saem destes mesmos valores. */
export interface Historico {
  meses: string[]
  habilidades: Habilidade[]
  sessoes: number[]
  anotacoes: number[]
  /** Percentual geral de cada mês. */
  geral: number[]
}

/** Os últimos 3 meses comparam quatro medições: a de partida e as três seguintes. */
export function recortar(historico: Historico, periodo: Periodo): Historico {
  const corte = <T>(lista: T[]) => (periodo === 3 ? lista.slice(-4) : lista)
  return {
    meses: corte(historico.meses),
    habilidades: historico.habilidades.map((h) => ({
      ...h,
      valores: corte(h.valores),
    })),
    sessoes: corte(historico.sessoes),
    anotacoes: corte(historico.anotacoes),
    geral: corte(historico.geral),
  }
}

/** Diferença, em pontos, entre a primeira e a última medição. */
export const avancoDe = ({ valores }: Pick<Habilidade, 'valores'>) =>
  (valores.at(-1) ?? 0) - (valores[0] ?? 0)

export const TOTAL_DE_PASSOS = 4

/** Para a família, cada 25% de uma habilidade vale um passo. */
export const passosDe = (valores: number[]) =>
  Math.floor((valores.at(-1) ?? 0) / (100 / TOTAL_DE_PASSOS))
