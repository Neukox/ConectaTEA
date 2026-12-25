import { anosPorExtenso } from './crianca'

export type PapelNoCuidado =
  'familia' | 'psicologia' | 'terapia' | 'fonoaudiologia'

export interface PessoaDoCuidado {
  nome: string
  papel: string
  foto: string
  area: PapelNoCuidado
}

/** O que a família e a equipe veem da criança. */
interface Ficha {
  nome: string
  anos: number
  nascimento: string
  diagnostico: string
  status: string
  serie: string
  escola: string
  cidade: string
  foto: string
  /** Família e profissionais, na ordem do ciclo: topo, direita, base e esquerda. */
  cuidado: [PessoaDoCuidado, PessoaDoCuidado, PessoaDoCuidado, PessoaDoCuidado]
}

export interface Contato {
  nome: string
  papel: string
  telefone: string
  foto: string
}

export interface AtividadeDaEquipe {
  tipo: 'sessao' | 'anotacao' | 'meta' | 'familia'
  titulo: string[]
  nota: string
  quando: string
}

export interface SessaoDaEquipe {
  hora: string
  data: string
  nome: string
  tipo: string
  foto: string
}

export interface FichaDaEquipe extends Ficha {
  genero: string
  observacoes: string[]
  responsaveis: Contato[]
  atividades: AtividadeDaEquipe[]
  sessoes: SessaoDaEquipe[]
}

export interface AtividadeDaFamilia {
  tipo: 'evolucao' | 'sessao' | 'grupo'
  titulo: string
  nota: string
  quando: string
}

export interface SessaoDaFamilia {
  dia: [semana: string, numero: string]
  mes: string
  horario: string
  area: string
  nome: string
  foto: string
  local: string
}

export interface FichaDaFamilia extends Ficha {
  interesses: string[]
  equipe: Array<{ nome: string; area: string; foto: string }>
  atividades: AtividadeDaFamilia[]
  sessoes: SessaoDaFamilia[]
}

export type Informacao = [rotulo: string, linhas: string[]]

/** Linhas do cartão "Informações da criança", comuns aos dois perfis. */
export const informacoesDe = (ficha: Ficha): Informacao[] => [
  ['Nome completo', [ficha.nome]],
  [
    'Data de nascimento',
    [`${ficha.nascimento} (${anosPorExtenso(ficha.anos)})`],
  ],
  ['Diagnóstico', [ficha.diagnostico]],
  ['Escolaridade', [`${ficha.serie} - ${ficha.escola}`]],
  ['Cidade', [ficha.cidade]],
]
