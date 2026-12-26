import { habilidadeDoTema, type Tema } from '~/shared/domain/tema'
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

export interface Avanco {
  area: Tema
  titulo: string
  texto: string[]
  feitos: number
  /** Já avançou, mas ainda não completou o primeiro passo. */
  aCaminho: boolean
}

/** Como cada área aparece para a família, na ordem em que é mostrada. */
const PARA_A_FAMILIA: Array<Pick<Avanco, 'area' | 'titulo' | 'texto'>> = [
  {
    area: 'comunicacao',
    titulo: 'Comunicação funcional',
    texto: ['Evolução na expressão', 'de necessidades.'],
  },
  {
    area: 'social',
    titulo: 'Interação social',
    texto: ['Participação em', 'atividades em grupo.'],
  },
  {
    area: 'rotina',
    titulo: 'Rotina e autonomia',
    texto: ['Maior independência', 'nas atividades diárias.'],
  },
  {
    area: 'atencao',
    titulo: 'Atenção e foco',
    texto: ['Tempo de atenção', 'nas atividades.'],
  },
  {
    area: 'regulacao',
    titulo: 'Regulação emocional',
    texto: ['Formas de se acalmar', 'e lidar com emoções.'],
  },
  {
    area: 'motora',
    titulo: 'Coordenação motora',
    texto: ['Movimentos do corpo', 'e das mãos.'],
  },
]

/**
 * Os passos da família vêm dos mesmos números do gráfico que a equipe vê. Uma área sem meta
 * registrada não aparece: "0 de 4" pareceria um atraso da criança.
 */
export const avancosDaFamilia = ({
  habilidades,
}: Pick<Historico, 'habilidades'>): Avanco[] =>
  PARA_A_FAMILIA.flatMap((avanco) => {
    const medida = habilidades.find(
      (h) => h.nome === habilidadeDoTema[avanco.area],
    )
    if (!medida) return []
    const feitos = passosDe(medida.valores)
    return {
      ...avanco,
      feitos,
      aCaminho: !feitos && (medida.valores.at(-1) ?? 0) > 0,
    }
  })
