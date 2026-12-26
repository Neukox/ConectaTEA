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

/**
 * O que o eixo escreve em cada data. Com mais de quatro meses, os nomes por extenso não cabem; nos
 * dias, aparece só o número, de cinco em cinco, e o último.
 */
export function rotuloDaData(
  { passo, datas }: Historico,
  i: number,
  pequena: boolean,
) {
  const data = datas[i]!
  if (passo === 'mes')
    return pequena || datas.length > 4 ? data.slice(0, 3) : data
  const dia = i + 1
  const ultimo = datas.length
  if (dia === ultimo) return data
  return (dia === 1 || dia % 5 === 0) && ultimo - dia > 2 ? String(dia) : ''
}

/** Nos dias, só ganha bolinha quem começou, mudou ou é o dia de hoje. */
export function marcos<Ponto extends { y: number }>(
  passo: Historico['passo'],
  pontos: Ponto[],
) {
  return pontos.filter(
    (p, i) =>
      passo === 'mes' ||
      i === 0 ||
      i === pontos.length - 1 ||
      p.y !== pontos[i - 1]!.y,
  )
}
