import { paraBr, rotuloDoDia, somarMinutos } from '~/shared/lib/datas'

export type StatusSessao = 'Em andamento' | 'Agendada' | 'Concluída'
export type TipoSessao = 'individual' | 'grupo' | 'ocupacional'

export interface Sessao {
  id: number
  crianca: string
  anos: number
  foto: string
  data: string
  /** Dia por extenso: "Hoje", "Amanhã" ou o dia da semana. */
  dia: string
  hora: string
  fim: string
  prof: { nome: string; area: string; foto: string }
  tipo: TipoSessao
  status: StatusSessao
}

export interface NovaSessao {
  crianca: { nome: string; anos: number; foto: string }
  /** `AAAA-MM-DD`. */
  data: string
  hora: string
  tipo: TipoSessao
}

/** Linha da agenda de hoje no painel. */
export type SessaoDeHoje = Pick<Sessao, 'hora' | 'foto'> & {
  nome: string
  tipo: string
}

export const DURACAO_EM_MINUTOS = 50

/** Campos que mudam juntos quando a sessão ganha um horário. */
export function horario(
  data: string,
  hora: string,
  hoje: string,
): Pick<Sessao, 'data' | 'dia' | 'hora' | 'fim'> {
  return {
    data: paraBr(data),
    dia: rotuloDoDia(data, hoje),
    hora,
    fim: somarMinutos(hora, DURACAO_EM_MINUTOS),
  }
}

export const OBJETIVOS_DA_SESSAO = [
  'Trabalhar a comunicação funcional',
  'Estimular a interação social',
  'Praticar estratégias de regulação emocional',
]
