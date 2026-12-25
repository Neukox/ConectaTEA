import type { Foco } from '~/modules/interpretador'
import type { Historico } from '../../domain/historico'

/**
 * `foco` destaca o trecho que o Capi está explicando; tocar no gráfico continua valendo.
 * `grande` usa o desenho do celular, mais alto, em qualquer tela.
 */
export interface OpcoesDeGrafico {
  /** Já recortado no período escolhido. */
  historico: Historico
  foco?: Foco
  grande?: boolean
}

/** Com mais de quatro meses, os nomes por extenso não cabem no eixo. */
export const rotuloDoMes = (mes: string, meses: string[], pequena: boolean) =>
  pequena || meses.length > 4 ? mes.slice(0, 3) : mes
