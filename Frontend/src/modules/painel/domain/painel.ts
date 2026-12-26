/** Números do topo que nenhum outro módulo calcula. */
export interface ResumoDaEquipe {
  criancas: number
  sessoesDaSemana: number
  /** Sem ele, o painel soma as metas de todas as situações. */
  metasAtivas?: number
  /** O que o número de notificações está contando. */
  notaDasNotificacoes: string
  /** Períodos que o progresso das metas deixa escolher. */
  periodos: string[]
}

export interface AtividadeRecente {
  id: string
  tipo: 'anotacao' | 'sessao' | 'meta' | 'progresso'
  titulo: string
  nota: string
  dia: string
  hora: string
}

export interface ProximaSessao {
  id: string
  /** `AAAA-MM-DD`. */
  data: string
  titulo: string
  horario: string
  profissional: string
  area: string
}

export interface ResumoDaFamilia {
  /** Nulo quando nada está marcado. */
  proximaSessao: ProximaSessao | null
  atividades: AtividadeRecente[]
}
