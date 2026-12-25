export type StatusCrianca = 'Em acompanhamento' | 'Em avaliação'

export interface Crianca {
  nome: string
  anos: number
  /** Idade por extenso, com os meses quando são conhecidos. */
  idade: string
  status: StatusCrianca
  tom: 'azul' | 'teal' | 'ambar'
  areas: string[]
  /** Metas ativas e total de metas. */
  ativas: number
  total: number
  /** Próxima sessão. */
  data: string
  hora: string
  sessao: string
  foto: string
}

export interface NovaCrianca {
  nome: string
  anos: number
  area: string
}

export const AREAS_DE_APOIO = [
  'Comunicação e linguagem',
  'Interação social',
  'Regulação emocional',
  'Autonomia',
]

/** Criança como a família vê na própria lista. */
export interface CriancaDaFamilia {
  nome: string
  anos: number
  foto: string
  acompanhamento: string
  resumo: string[]
  atualizacao: string
  nota: string[]
  profissionais: Array<[nome: string, area: string]>
}

export const anosPorExtenso = (anos: number) =>
  `${anos} ${anos === 1 ? 'ano' : 'anos'}`
