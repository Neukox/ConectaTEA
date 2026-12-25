import type {
  Destino,
  IdSecao,
  LinkDoPassaporte,
  MudancaDeSecao,
  PassaporteAberto,
  SecaoDoPassaporte,
} from './passaporte'

export interface RepositorioDePassaporte {
  /** Vazio quando a família ainda não montou o passaporte. */
  listarSecoes(crianca: string): Promise<SecaoDoPassaporte[]>
  mudarSecao(
    crianca: string,
    id: IdSecao,
    mudanca: MudancaDeSecao,
  ): Promise<void>
}

/** Quem está fora da equipe lê o passaporte por um link com prazo. */
export interface RepositorioDeLinks {
  listar(crianca: string): Promise<LinkDoPassaporte[]>
  criar(
    crianca: string,
    destino: Destino,
    dias: number,
  ): Promise<LinkDoPassaporte>
  encerrar(crianca: string, id: string): Promise<void>
  /** Desfaz um encerramento. */
  reativar(crianca: string, id: string): Promise<void>
}

export interface LeitorDePassaporte {
  /** Nulo quando o código não existe, venceu ou foi encerrado. */
  abrir(codigo: string): Promise<PassaporteAberto | null>
}
