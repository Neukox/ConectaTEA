/** Números do topo que nenhum outro módulo calcula. */
export interface ResumoDaEquipe {
  criancas: number
  sessoesDaSemana: number
}

export interface AtividadeRecente {
  tipo: 'anotacao' | 'sessao' | 'meta' | 'progresso'
  titulo: string
  nota: string
  dia: string
  hora: string
}

export interface ProximaSessao {
  /** `AAAA-MM-DD`. */
  data: string
  titulo: string
  horario: string
  profissional: string
  area: string
}

export interface ResumoDaFamilia {
  crianca: { nome: string; anos: number; foto: string }
  proximaSessao: ProximaSessao
  atividades: AtividadeRecente[]
}
