import { paraBr, paraIso, rotuloDoDia, somarMinutos } from '~/shared/lib/datas'

export type StatusSessao =
  | 'Em andamento'
  | 'Agendada'
  /** O horário passou e o registro ainda não foi feito. */
  | 'A registrar'
  | 'Concluída'
  | 'Faltou'
export type TipoSessao =
  'individual' | 'grupo' | 'ocupacional' | 'fonoaudiologia' | 'avaliacao'

export interface Sessao {
  id: string
  criancaId: string
  crianca: string
  anos: number
  /** Ex.: "TEA Nível 1". */
  nivel?: string
  foto: string
  /** Foto maior, para os detalhes. */
  retrato?: string
  data: string
  /** Dia por extenso: "Hoje", "Amanhã" ou o dia da semana. */
  dia: string
  hora: string
  fim: string
  /** Em minutos. */
  duracao: number
  prof: { nome: string; area: string; foto: string }
  tipo: TipoSessao
  online: boolean
  local?: string
  status: StatusSessao
  /** O que foi trabalhado ou, antes do registro, o que dá para trabalhar. */
  objetivos: string[]
  /** Só quem atende muda a sessão. */
  podeEditar: boolean
  podeRegistrar: boolean
}

export interface NovaSessao {
  crianca: { id: string; nome: string; anos: number; foto: string }
  /** `AAAA-MM-DD`. */
  data: string
  hora: string
  tipo: TipoSessao
  online: boolean
}

export interface Registro {
  comoFoi: string
  objetivos: string[]
}

/** Linha da agenda no painel. */
export type ProximaSessao = Pick<Sessao, 'id' | 'hora' | 'foto'> & {
  nome: string
  /** Tipo da sessão, com o dia na frente quando não é hoje. */
  descricao: string
  agora: boolean
}

/** Não espera mais nada de quem atende. */
export const encerrada = ({ status }: Pick<Sessao, 'status'>) =>
  status === 'Concluída' || status === 'Faltou'

/** O que a família quer saber primeiro: quantas já foram e qual vem agora. */
export interface ResumoDasSessoes {
  realizadas: number
  faltas: number
  /** Ainda por vir, contando a que está acontecendo. */
  marcadas: number
  seguinte?: Sessao
}

const porVir = ({ status }: Sessao) =>
  status === 'Agendada' || status === 'Em andamento'

const momentoDe = ({ data, hora }: Sessao) => paraIso(data) + hora

export function resumir(sessoes: readonly Sessao[]): ResumoDasSessoes {
  const proximas = sessoes
    .filter(porVir)
    .sort((a, b) => momentoDe(a).localeCompare(momentoDe(b)))
  const em = (status: StatusSessao) =>
    sessoes.filter((s) => s.status === status).length
  return {
    realizadas: em('Concluída'),
    faltas: em('Faltou'),
    marcadas: proximas.length,
    seguinte: proximas[0],
  }
}

export const DURACAO_EM_MINUTOS = 50

/** Campos que mudam juntos quando a sessão ganha um horário. */
export function horario(
  data: string,
  hora: string,
  hoje: string,
  duracao = DURACAO_EM_MINUTOS,
): Pick<Sessao, 'data' | 'dia' | 'hora' | 'fim' | 'duracao'> {
  return {
    data: paraBr(data),
    dia: rotuloDoDia(data, hoje),
    hora,
    fim: somarMinutos(hora, duracao),
    duracao,
  }
}
