import type { ClienteHttp } from '~/shared/infrastructure/ClienteHttp'
import { fotoDe } from '~/shared/infrastructure/contrato'
import type {
  ContaDaFamilia,
  MudancaNaFamilia,
  ServicoDaFamilia,
} from '../../domain/contaDaFamilia'

interface ContaDaApi {
  nome: string
  email: string
  telefone: string | null
  endereco: string | null
  fotoUrl: string | null
  emailConfirmado: boolean
}

export class ContaDaFamiliaHttp implements ServicoDaFamilia {
  private readonly api: ClienteHttp

  constructor(api: ClienteHttp) {
    this.api = api
  }

  async obter(): Promise<ContaDaFamilia> {
    const conta = await this.api.ler<ContaDaApi>('/users/me')
    return {
      nome: conta.nome,
      telefone: conta.telefone ?? '',
      endereco: conta.endereco ?? '',
      email: conta.email,
      emailConfirmado: conta.emailConfirmado,
      foto: fotoDe(conta, this.api),
    }
  }

  async salvar(mudanca: MudancaNaFamilia) {
    await this.api.alterar('PATCH', '/users/me', mudanca)
  }

  async trocarFoto(foto: File) {
    await this.api.alterar('PUT', '/users/me/foto', foto)
  }
}
