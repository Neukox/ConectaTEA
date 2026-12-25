import type { ClienteHttp } from '~/shared/infrastructure/ClienteHttp'
import { fotoDe, type SessaoDaApi } from '~/shared/infrastructure/contrato'
import type { Conta, MudancaNaConta } from '../../domain/conta'
import type { ServicoDaConta } from '../../domain/ServicoDaConta'

interface ContaDaApi {
  nome: string
  email: string
  telefone: string | null
  fotoUrl: string | null
}

interface PerfilDaApi {
  profissao: string | null
  registroProfissional: string | null
}

const MAXIMO = 500

export class ContaHttp implements ServicoDaConta {
  readonly demonstracao = false
  private readonly api: ClienteHttp

  constructor(api: ClienteHttp) {
    this.api = api
  }

  async obter(): Promise<Conta> {
    const [conta, perfil, painel, sessoes] = await Promise.all([
      this.api.ler<ContaDaApi>('/users/me'),
      this.api.ler<PerfilDaApi>('/profissionais/me'),
      this.api.ler<{ criancas: number }>('/painel'),
      this.api.ler<SessaoDaApi[]>('/sessoes', {
        status: 'REALIZADA',
        limite: MAXIMO,
      }),
    ])
    return {
      nome: conta.nome,
      profissao: perfil.profissao ?? '',
      registro: perfil.registroProfissional ?? '',
      telefone: conta.telefone ?? '',
      email: conta.email,
      foto: fotoDe(conta, this.api),
      criancas: painel.criancas,
      // A lista traz também as sessões de colegas com as mesmas crianças.
      sessoesRealizadas: sessoes.filter(({ podeEditar }) => podeEditar).length,
    }
  }

  async salvar({ nome, telefone, profissao, registro }: MudancaNaConta) {
    await this.api.alterar('PATCH', '/users/me', { nome, telefone })
    await this.api.alterar('PATCH', '/profissionais/me', {
      profissao: profissao || null,
      registroProfissional: registro || null,
    })
  }

  async trocarFoto(foto: File) {
    await this.api.alterar('PUT', '/users/me/foto', foto)
  }
}
