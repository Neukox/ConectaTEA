/** Quantos meses a pessoa quer ver. */
export type Periodo = 3 | 6

/** Nulo no mês em que ainda não havia meta para medir. */
export type Medicao = number | null

export interface Habilidade<Valor extends Medicao = Medicao> {
  nome: string
  /** Nome dentro de uma frase, com artigo. */
  comArtigo: string
  plural?: boolean
  /** Percentual em cada mês, na ordem de `Historico.meses`. */
  valores: Valor[]
}

/** Medições mês a mês. Os gráficos e as leituras do Capi saem destes mesmos valores. */
export interface Historico<Valor extends Medicao = Medicao> {
  meses: string[]
  habilidades: Habilidade<Valor>[]
  sessoes: number[]
  anotacoes: number[]
  /** Percentual geral de cada mês. */
  geral: Valor[]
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
export function avancoDe({ valores }: Pick<Habilidade, 'valores'>) {
  const medidos = valores.filter((v) => v !== null)
  return (medidos.at(-1) ?? 0) - (medidos[0] ?? 0)
}

export const TOTAL_DE_PASSOS = 4

/** Para a família, cada 25% de uma habilidade vale um passo. */
export const passosDe = (valores: readonly Medicao[]) =>
  Math.floor((valores.at(-1) ?? 0) / (100 / TOTAL_DE_PASSOS))

const medido = (valor: Medicao) => valor !== null

/** Parte do histórico em que dá para comparar o começo com o fim. */
export interface Comparacao {
  /** Mês do histórico completo em que a comparação começa. */
  inicio: number
  historico: Historico<number>
  /** Habilidades que entraram depois e ainda não têm com o que comparar. */
  recentes: Habilidade[]
}

/** Nulo enquanto não há duas medições seguidas até hoje. */
export function comparar(historico: Historico): Comparacao | null {
  const inicio = historico.geral.findIndex(medido)
  if (inicio < 0 || historico.meses.length - inicio < 2) return null
  const { meses, habilidades, sessoes, anotacoes, geral } = historico
  const completas: Habilidade<number>[] = []
  const recentes: Habilidade[] = []
  for (const habilidade of habilidades) {
    const valores = habilidade.valores.slice(inicio)
    if (valores.every((v) => v !== null))
      completas.push({ ...habilidade, valores })
    else if (medido(valores.at(-1) ?? null)) recentes.push(habilidade)
  }
  const geralMedido = geral.slice(inicio)
  if (!completas.length || !geralMedido.every((v) => v !== null)) return null
  return {
    inicio,
    recentes,
    historico: {
      meses: meses.slice(inicio),
      habilidades: completas,
      sessoes: sessoes.slice(inicio),
      anotacoes: anotacoes.slice(inicio),
      geral: geralMedido,
    },
  }
}
