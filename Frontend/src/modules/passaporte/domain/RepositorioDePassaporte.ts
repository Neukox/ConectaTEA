import type {
  Destino,
  IdSecao,
  LinkDoPassaporte,
  MudancaDeSecao,
  SecaoDoPassaporte,
} from './passaporte'

export interface RepositorioDePassaporte {
  /** Vazio quando a família ainda não montou o passaporte. */
  listarSecoes(crianca?: string): Promise<SecaoDoPassaporte[]>
  mudarSecao(id: IdSecao, mudanca: MudancaDeSecao): Promise<void>
}

/** Quem está fora da equipe lê o passaporte por um link com prazo. */
export interface RepositorioDeLinks {
  listar(): Promise<LinkDoPassaporte[]>
  criar(destino: Destino, dias: number): Promise<LinkDoPassaporte>
  encerrar(codigo: string): Promise<void>
  /** Desfaz um encerramento. */
  reativar(codigo: string): Promise<void>
}
