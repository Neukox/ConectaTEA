import { anosPorExtenso, type StatusCrianca } from './crianca'

export type PapelNoCuidado =
  'familia' | 'psicologia' | 'terapia' | 'fonoaudiologia' | 'outra'

export interface PessoaDoCuidado {
  nome: string
  papel: string
  foto: string
  area: PapelNoCuidado
}

/** O que a família e a equipe veem da criança. Texto vazio quer dizer "não informado". */
interface Ficha {
  id: string
  nome: string
  anos: number
  nascimento: string
  genero: string
  diagnostico: string
  status: StatusCrianca
  serie: string
  escola: string
  cidade: string
  foto: string
  /** Família e profissionais na ordem do ciclo. */
  cuidado: PessoaDoCuidado[]
  /** Quem está vendo pode mudar o cadastro. */
  podeEditar: boolean
  /** Só para leitura até alguém reativar. */
  arquivada: boolean
  podeReativar: boolean
}

/** Quantas pessoas cabem no desenho do ciclo. */
export const LUGARES_NO_CICLO = 4

/** Uma pessoa da família abre o ciclo e os profissionais vêm em seguida; sobrando lugar, o resto da família. */
export function escolherParaOCiclo(pessoas: PessoaDoCuidado[]) {
  const familia = pessoas.filter((p) => p.area === 'familia')
  const equipe = pessoas.filter((p) => p.area !== 'familia')
  return [...familia.slice(0, 1), ...equipe, ...familia.slice(1)].slice(
    0,
    LUGARES_NO_CICLO,
  )
}

export interface Contato {
  nome: string
  papel: string
  /** Vazio quando a pessoa não informou. */
  telefone: string
  foto: string
}

export type TipoDeAtividade = 'sessao' | 'anotacao' | 'meta' | 'familia'

export interface AtividadeDaEquipe {
  id: string
  tipo: TipoDeAtividade
  titulo: string[]
  nota: string
  quando: string
}

export interface SessaoDaEquipe {
  id: string
  hora: string
  data: string
  nome: string
  tipo: string
  foto: string
}

export interface FichaDaEquipe extends Ficha {
  observacoes: string[]
  responsaveis: Contato[]
  atividades: AtividadeDaEquipe[]
  sessoes: SessaoDaEquipe[]
}

export interface AtividadeDaFamilia {
  id: string
  tipo: TipoDeAtividade
  titulo: string
  nota: string
  quando: string
}

export interface SessaoDaFamilia {
  id: string
  dia: [semana: string, numero: string]
  mes: string
  horario: string
  area: string
  nome: string
  foto: string
  local: string
  online: boolean
}

export interface FichaDaFamilia extends Ficha {
  interesses: string[]
  equipe: Array<{ nome: string; area: string; foto: string }>
  atividades: AtividadeDaFamilia[]
  sessoes: SessaoDaFamilia[]
}

export type Informacao = [rotulo: string, linhas: string[]]

const NAO_INFORMADO = 'Não informado'

/** Linhas do cartão "Informações da criança", comuns aos dois perfis. */
export const informacoesDe = (ficha: Ficha): Informacao[] => [
  ['Nome completo', [ficha.nome]],
  [
    'Data de nascimento',
    [`${ficha.nascimento} (${anosPorExtenso(ficha.anos)})`],
  ],
  ['Diagnóstico', [ficha.diagnostico || NAO_INFORMADO]],
  [
    'Escolaridade',
    [[ficha.serie, ficha.escola].filter(Boolean).join(' - ') || NAO_INFORMADO],
  ],
  ['Cidade', [ficha.cidade || NAO_INFORMADO]],
]

export const linhasOuNaoInformado = (linhas: string[]) =>
  linhas.length ? linhas : [NAO_INFORMADO]
