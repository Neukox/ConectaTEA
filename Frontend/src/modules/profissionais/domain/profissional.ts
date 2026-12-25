export interface Profissional {
  id: string
  nome: string
  profissao: string
  /** Vazio quando não foi informado. */
  registro: string
  foto: string
  areas: string[]
}

export interface Area {
  id: string
  nome: string
}

export interface FiltroDeProfissionais {
  texto: string
  /** Id da área, ou vazio para todas. */
  area: string
}

export interface PaginaDeProfissionais {
  itens: Profissional[]
  temMais: boolean
}

export type SituacaoDaConexao = 'aceita' | 'recebida' | 'enviada'

/** Laço entre dois profissionais. Não dá acesso a nenhuma criança. */
export interface Conexao {
  id: string
  situacao: SituacaoDaConexao
  profissional: Pick<Profissional, 'id' | 'nome' | 'profissao' | 'foto'>
}

export const conexaoCom = (
  conexoes: readonly Conexao[],
  { id }: Pick<Profissional, 'id'>,
) => conexoes.find(({ profissional }) => profissional.id === id)
