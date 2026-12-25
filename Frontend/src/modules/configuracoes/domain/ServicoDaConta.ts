import type { Conta, MudancaNaConta } from './conta'

export interface ServicoDaConta {
  /** Verdadeiro quando os ajustes que ainda não existem podem ser só experimentados. */
  readonly demonstracao: boolean
  obter(): Promise<Conta>
  salvar(mudanca: MudancaNaConta): Promise<void>
  trocarFoto(foto: File): Promise<void>
}
