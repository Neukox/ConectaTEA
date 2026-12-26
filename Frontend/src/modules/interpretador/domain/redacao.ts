/** Pequenos ajudantes para escrever as leituras em português corrido. */
const NOMES_DOS_MESES: Record<string, string> = {
  Jan: 'janeiro',
  Fev: 'fevereiro',
  Mar: 'março',
  Abr: 'abril',
  Mai: 'maio',
  Jun: 'junho',
  Jul: 'julho',
  Ago: 'agosto',
  Set: 'setembro',
  Out: 'outubro',
  Nov: 'novembro',
  Dez: 'dezembro',
}
/** `Mai 2025` vira `maio`. */
export const mesPorExtenso = (mes: string) =>
  NOMES_DOS_MESES[mes.slice(0, 3)] ?? mes
/** `15 mai` vira `15 de maio`. */
export function dataPorExtenso(data: string) {
  const [dia = '', mes = ''] = data.split(' ')
  return `${Number(dia)} de ${mesPorExtenso(maiuscula(mes))}`
}
export const maiuscula = (t: string) => t.charAt(0).toUpperCase() + t.slice(1)
/** Diferença entre duas medições, sem o sinal. */
export const pontos = (n: number) =>
  `${Math.abs(n)} ${Math.abs(n) === 1 ? 'ponto' : 'pontos'}`
/** Junta itens como em uma frase: "a, b e c". */
export const listar = (itens: string[]) =>
  itens.length < 2
    ? itens.join('')
    : `${itens.slice(0, -1).join(', ')} e ${itens.at(-1)}`
