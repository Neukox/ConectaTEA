import { passosDe, type Historico } from './historico'

export type AreaDeProgresso =
  'comunicacao' | 'interacao' | 'autonomia' | 'regulacao'

export interface ProgressoDaMeta {
  nome: string
  area: AreaDeProgresso
  /** Percentual concluído, de 0 a 100. */
  valor: number
}

export interface Marco {
  data: string
  texto: string[]
  tipo: 'comunicacao' | 'interacao' | 'rotina' | 'regulacao'
}

/** Números do topo da tela de progresso. */
export interface IndicadoresDeProgresso {
  ativas: number
  emProgresso: number
  concluidas: number
  pausadas: number
}

export interface ResumoDoProgresso {
  indicadores: IndicadoresDeProgresso
  metas: ProgressoDaMeta[]
  marcos: Marco[]
}

export type AreaDaFamilia = 'comunicacao' | 'interacao' | 'rotina'

export interface Avanco {
  area: AreaDaFamilia
  titulo: string
  texto: string[]
  feitos: number
}

const PARA_A_FAMILIA: Array<Omit<Avanco, 'feitos'> & { habilidade: string }> = [
  {
    area: 'comunicacao',
    habilidade: 'Comunicação',
    titulo: 'Comunicação funcional',
    texto: ['Evolução na expressão', 'de necessidades.'],
  },
  {
    area: 'interacao',
    habilidade: 'Habilidades sociais',
    titulo: 'Interação social',
    texto: ['Participação em', 'atividades em grupo.'],
  },
  {
    area: 'rotina',
    habilidade: 'Autonomia',
    titulo: 'Rotina e autonomia',
    texto: ['Maior independência', 'nas atividades diárias.'],
  },
]

/** Os passos da família vêm dos mesmos números do gráfico que a equipe vê. */
export const avancosDaFamilia = ({
  habilidades,
}: Pick<Historico, 'habilidades'>): Avanco[] =>
  PARA_A_FAMILIA.map(({ habilidade, ...avanco }) => ({
    ...avanco,
    feitos: passosDe(
      habilidades.find((h) => h.nome === habilidade)?.valores ?? [],
    ),
  }))
