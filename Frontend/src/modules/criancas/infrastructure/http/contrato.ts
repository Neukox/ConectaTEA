/** Respostas da API, como estão em `/api/openapi.json`. */

export type StatusDaApi =
  'PENDENTE_CLASSIFICACAO' | 'EM_ACOMPANHAMENTO' | 'PAUSADO' | 'ENCERRADO'

export interface CriancaResumidaDaApi {
  id: string
  nome: string
  dataNascimento: string
  fotoUrl: string | null
  status: StatusDaApi
  areasApoio: string[]
  metasAtivas: number
  metasTotal: number
  proximaSessao: { dataHora: string; profissionalNome: string } | null
  profissionais: Array<{ nome: string; profissao: string | null }>
  ultimaAtividadeEm: string | null
}

export interface CriancaDaApi extends CriancaResumidaDaApi {
  genero: string | null
  diagnostico: string | null
  nivelSuporte: number | null
  observacoes: string | null
  escola: string | null
  escolaridade: string | null
  cidade: string | null
  uf: string | null
  interesses: string[]
  podeEditar: boolean
  arquivada: boolean
}

export interface MembroDaApi {
  nome: string
  papel: 'RESPONSAVEL_GESTOR' | 'RESPONSAVEL' | 'PROFISSIONAL'
  parentesco: string | null
  telefone: string | null
  profissao: string | null
  fotoUrl: string | null
}

export interface CirculoDaApi {
  souGestor: boolean
  membros: MembroDaApi[]
}
