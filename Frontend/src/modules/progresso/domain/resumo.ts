import type { Tema } from '~/shared/domain/tema'
import { passosDe, type Historico } from './historico'

export interface ProgressoDaMeta {
  id: string
  nome: string
  tema: Tema
  /** Percentual concluído, de 0 a 100. */
  valor: number
}

export interface Marco {
  id: string
  data: string
  texto: string[]
  tema: Tema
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
  /** Comentário escrito para esta criança; sem ele, o Capi lê o gráfico. */
  insight?: string[]
}

export type AreaDaFamilia = 'comunicacao' | 'interacao' | 'rotina'

export interface Avanco {
  area: AreaDaFamilia
  titulo: string
  texto: string[]
  feitos: number
  /** Já avançou, mas ainda não completou o primeiro passo. */
  aCaminho: boolean
}

const PARA_A_FAMILIA: Array<
  Omit<Avanco, 'feitos' | 'aCaminho'> & { habilidade: string }
> = [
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
  PARA_A_FAMILIA.map(({ habilidade, ...avanco }) => {
    const valores = habilidades.find((h) => h.nome === habilidade)?.valores
    const feitos = passosDe(valores ?? [])
    return {
      ...avanco,
      feitos,
      aCaminho: !feitos && (valores?.at(-1) ?? 0) > 0,
    }
  })
