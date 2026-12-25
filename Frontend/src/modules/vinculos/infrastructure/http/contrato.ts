/** Respostas da API, como estão em `/api/openapi.json`. */

export type PapelDaApi = 'RESPONSAVEL_GESTOR' | 'RESPONSAVEL' | 'PROFISSIONAL'

export interface ConviteDaApi {
  papel: PapelDaApi
  crianca: { primeiroNome: string; idade: number }
  emissor: {
    nome: string
    profissao: string | null
    registroProfissional: string | null
    fotoUrl: string | null
  }
}

export interface CirculoDaApi {
  souGestor: boolean
  possoSair: boolean
  membros: Array<{
    usuarioId: string
    nome: string
    papel: PapelDaApi
    parentesco: string | null
    profissao: string | null
    fotoUrl: string | null
    acoes: { podeRemover: boolean; podeReceberGestao: boolean }
  }>
}

export interface ConviteEmitidoDaApi {
  id: string
  papel: PapelDaApi
  email: string | null
  status: string
  expiraEm: string
}

export interface PedidoDaApi {
  id: string
  papel: PapelDaApi
  parentesco: string | null
  solicitante: {
    nome: string
    email: string
    profissao: string | null
    fotoUrl: string | null
  }
}

export interface PedidoFeitoDaApi {
  id: string
  criancaPrimeiroNome: string
  papel: PapelDaApi
  status: 'PENDENTE' | 'APROVADA' | 'RECUSADA'
  criadaEm: string
  decididaEm: string | null
}
