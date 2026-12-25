/** Atividade curta que leva uma meta para a rotina de casa. */
export type Resposta = 'conseguiu' | 'ajuda' | 'nao-deu'

export const respostas: Record<Resposta, string> = {
  conseguiu: 'Conseguiu',
  ajuda: 'Com ajuda',
  'nao-deu': 'Hoje não deu',
}

export interface DiaDaMissao {
  dia: string
  data: string
  resposta?: Resposta
}

export interface ModeloDeMissao {
  titulo: string
  /** Meta que a atividade ajuda a treinar. */
  meta: string
  quando: string
  passos: string[]
  porque: string
}

export interface Missao extends ModeloDeMissao {
  id: number
  autor: string
  /** De segunda a domingo. */
  dias: DiaDaMissao[]
  /** Posição do dia de hoje em `dias`. */
  hoje: number
  recado?: string
}

export interface MissaoAnterior {
  titulo: string
  meta: string
  semana: string
  respondidos: number
  conseguiu: number
}

export const respostaDeHoje = ({ dias, hoje }: Pick<Missao, 'dias' | 'hoje'>) =>
  dias[hoje]?.resposta

export function contarRespostas(missao: Missao) {
  const dadas = missao.dias.flatMap((d) => (d.resposta ? [d.resposta] : []))
  const quantos = (r: Resposta) => dadas.filter((x) => x === r).length
  return {
    total: dadas.length,
    conseguiu: quantos('conseguiu'),
    ajuda: quantos('ajuda'),
    'nao-deu': quantos('nao-deu'),
  }
}

/** O que o Capi lê em voz alta. Mudar este texto pede uma gravação nova. */
export const textoDaMissao = (
  m: Pick<Missao, 'titulo' | 'quando' | 'passos'>,
) => [`${m.titulo}.`, `${m.quando}.`, ...m.passos].join(' ')
