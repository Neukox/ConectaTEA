import type { Tema } from '~/shared/domain/tema'
import { emData, paraBr, somarDias } from '~/shared/lib/datas'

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

interface Atividade {
  titulo: string
  quando: string
  passos: string[]
  porque: string
}

export interface ModeloDeMissao extends Atividade {
  /** Área da meta que a atividade ajuda a treinar. */
  tema: Tema
}

export interface NovaMissao extends Atividade {
  /** Id da criança. */
  crianca: string
  meta: { id: string; titulo: string; tema: Tema }
}

export interface Missao extends Atividade {
  id: string
  /** Título da meta treinada. */
  meta: string
  tema: Tema
  autor: string
  autorFoto: string
  /** De segunda a domingo. */
  dias: DiaDaMissao[]
  /** Posição do dia de hoje em `dias`. */
  hoje: number
  recado?: string
  /** Quem deixou o recado, quando se sabe. */
  quemEscreveu?: string
}

export interface MissaoAnterior {
  id: string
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

const DIAS = ['Seg', 'Ter', 'Qua', 'Qui', 'Sex', 'Sáb', 'Dom']

/** De segunda a domingo da semana de `hoje`, com as respostas guardadas por dia. */
export function montarSemana(
  hoje: string,
  respostas: ReadonlyMap<string, Resposta>,
): Pick<Missao, 'dias' | 'hoje'> {
  const posicao = (emData(hoje).getDay() + 6) % 7
  return {
    hoje: posicao,
    dias: DIAS.map((dia, i) => {
      const data = somarDias(hoje, i - posicao)
      return {
        dia,
        data: paraBr(data).slice(0, 5),
        resposta: respostas.get(data),
      }
    }),
  }
}
