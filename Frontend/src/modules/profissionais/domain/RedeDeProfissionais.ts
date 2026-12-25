import type {
  Area,
  Conexao,
  FiltroDeProfissionais,
  PaginaDeProfissionais,
} from './profissional'

/** Todos os profissionais do ConectaTEA, sem quem está procurando. */
export interface DiretorioDeProfissionais {
  /** A primeira página é a 1. */
  buscar(
    filtro: FiltroDeProfissionais,
    pagina: number,
  ): Promise<PaginaDeProfissionais>
  listarAreas(): Promise<Area[]>
}

/** Com quem a pessoa já tem ou pediu uma conexão. */
export interface RedeDeConexoes {
  listar(): Promise<Conexao[]>
  /** Recebe o id do profissional. */
  pedir(profissional: string): Promise<void>
  responder(id: string, aceitar: boolean): Promise<void>
  /** Desfaz a conexão ou cancela o próprio pedido. */
  desfazer(id: string): Promise<void>
}
