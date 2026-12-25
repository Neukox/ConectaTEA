export interface ContaDaFamilia {
  nome: string
  /** Vazio quando ainda não foi informado, como o endereço. */
  telefone: string
  endereco: string
  email: string
  emailConfirmado: boolean
  foto: string
}

export type MudancaNaFamilia = Pick<
  ContaDaFamilia,
  'nome' | 'telefone' | 'endereco'
>

export interface ServicoDaFamilia {
  obter(): Promise<ContaDaFamilia>
  salvar(mudanca: MudancaNaFamilia): Promise<void>
  trocarFoto(foto: File): Promise<void>
}
