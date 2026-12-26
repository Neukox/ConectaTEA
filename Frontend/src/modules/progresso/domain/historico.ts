export const PERIODOS = ['mes', 3, 6] as const

/** O mês atual, dia a dia, ou os últimos meses, com uma medição por mês. */
export type Periodo = (typeof PERIODOS)[number]
export type EmMeses = Exclude<Periodo, 'mes'>

/** Nulo enquanto não havia meta para medir. */
export type Medicao = number | null

export interface Habilidade<Valor extends Medicao = Medicao> {
  nome: string
  /** Nome dentro de uma frase, com artigo. */
  comArtigo: string
  plural?: boolean
  /** Percentual em cada data, na ordem de `Historico.datas`. */
  valores: Valor[]
}

/** O mês atual, dia a dia, com o que cada dia mudou. */
export interface MesAtual extends Historico {
  passo: 'dia'
  /**
   * Pontos ganhos ou perdidos em cada dia, por habilidade, com até uma casa decimal. Não é a diferença entre os valores: uma
   * meta nova ou retomada mexe na média sem que a criança tenha avançado.
   */
  avancos: number[][]
}

export interface HistoricoMensal extends Historico {
  passo: 'mes'
}

export type HistoricoNoPeriodo = MesAtual | HistoricoMensal

/** Medições ao longo do tempo. Os gráficos e as leituras do Capi saem destes mesmos valores. */
export interface Historico<Valor extends Medicao = Medicao> {
  passo: 'dia' | 'mes'
  /** `Mai 2025` em cada mês ou `15 mai` em cada dia. */
  datas: string[]
  habilidades: Habilidade<Valor>[]
  sessoes: number[]
  anotacoes: number[]
  /** Percentual geral em cada data. */
  geral: Valor[]
}

/** Os últimos 3 meses comparam quatro medições: a de partida e as três seguintes. */
export function recortar(
  historico: HistoricoMensal,
  periodo: EmMeses,
): HistoricoMensal {
  const corte = <T>(lista: T[]) => (periodo === 3 ? lista.slice(-4) : lista)
  return {
    passo: 'mes',
    datas: corte(historico.datas),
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

/** `, que já tem 2 de 4 passos alcançados`, para continuar uma frase; vazio antes do primeiro passo. */
export function comPassos(valores: readonly Medicao[]) {
  const passos = passosDe(valores)
  return passos
    ? `, que já tem ${passos} de ${TOTAL_DE_PASSOS} ${passos === 1 ? 'passo alcançado' : 'passos alcançados'}`
    : ''
}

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
  if (inicio < 0 || historico.datas.length - inicio < 2) return null
  const { passo, datas, habilidades, sessoes, anotacoes, geral } = historico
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
      passo,
      datas: datas.slice(inicio),
      habilidades: completas,
      sessoes: sessoes.slice(inicio),
      anotacoes: anotacoes.slice(inicio),
      geral: geralMedido,
    },
  }
}
