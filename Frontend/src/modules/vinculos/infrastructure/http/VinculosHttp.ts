import { diaEHora, paraBr } from '~/shared/lib/datas'
import { retrato } from '~/shared/lib/retrato'
import type { ClienteHttp } from '~/shared/infrastructure/ClienteHttp'
import type { Circulo, NovoConvite } from '../../domain/circulo'
import type {
  Aceite,
  Convite,
  PapelNoCirculo,
  PedidoFeito,
  ResultadoDoVinculo,
} from '../../domain/convite'
import type {
  RepositorioDeCirculos,
  ServicoDeVinculos,
} from '../../domain/ServicoDeVinculos'
import type {
  CirculoDaApi,
  ConviteDaApi,
  ConviteEmitidoDaApi,
  PapelDaApi,
  PedidoDaApi,
  PedidoFeitoDaApi,
} from './contrato'

const papelDe: Record<PapelDaApi, PapelNoCirculo> = {
  RESPONSAVEL_GESTOR: 'gestor',
  RESPONSAVEL: 'responsavel',
  PROFISSIONAL: 'profissional',
}
const papelDaApi: Record<PapelNoCirculo, PapelDaApi> = {
  gestor: 'RESPONSAVEL_GESTOR',
  responsavel: 'RESPONSAVEL',
  profissional: 'PROFISSIONAL',
}

const situacaoDe: Record<PedidoFeitoDaApi['status'], PedidoFeito['situacao']> =
  {
    PENDENTE: 'aguardando',
    APROVADA: 'aprovado',
    RECUSADA: 'recusado',
  }

const diaDe = (instante: string) => paraBr(diaEHora(instante).dia)

const fotoDe = (
  api: ClienteHttp,
  { nome, fotoUrl }: { nome: string; fotoUrl: string | null },
) => (fotoUrl ? api.enderecoDe(fotoUrl) : retrato(nome))

const conviteEm = (codigo: string) =>
  `/vinculos/convites/${encodeURIComponent(codigo)}`

export class VinculosHttp implements ServicoDeVinculos {
  readonly codigoDeExemplo = ''
  private readonly api: ClienteHttp

  constructor(api: ClienteHttp) {
    this.api = api
  }

  async conferir(codigo: string): Promise<Convite> {
    const { papel, crianca, emissor } = await this.api.ler<ConviteDaApi>(
      conviteEm(codigo),
    )
    return {
      codigo,
      papel: papelDe[papel],
      crianca: {
        nome: crianca.primeiroNome,
        anos: crianca.idade,
        foto: retrato(crianca.primeiroNome),
      },
      profissional: {
        nome: emissor.nome,
        area: emissor.profissao ?? '',
        registro: emissor.registroProfissional ?? '',
        foto: emissor.fotoUrl
          ? this.api.enderecoDe(emissor.fotoUrl)
          : undefined,
      },
    }
  }

  async aceitar({
    codigo,
    parentesco,
    responsavelLegal,
  }: Aceite): Promise<ResultadoDoVinculo> {
    const { situacao } = await this.api.alterar<{
      situacao: 'VINCULADO' | 'AGUARDANDO_APROVACAO'
    }>('POST', `${conviteEm(codigo)}/aceite`, {
      consentimento: true,
      responsavelLegal,
      ...(parentesco && { parentesco }),
    })
    return situacao === 'VINCULADO' ? 'vinculado' : 'aguardando'
  }

  async listarPedidosFeitos(): Promise<PedidoFeito[]> {
    const pedidos = await this.api.ler<PedidoFeitoDaApi[]>(
      '/vinculos/solicitacoes',
    )
    return pedidos.map((pedido) => ({
      id: pedido.id,
      crianca: pedido.criancaPrimeiroNome,
      papel: papelDe[pedido.papel],
      situacao: situacaoDe[pedido.status],
      dia: diaDe(pedido.decididaEm ?? pedido.criadaEm),
    }))
  }
}

const circuloDe = (crianca: string) =>
  `/criancas/${encodeURIComponent(crianca)}/circulo`

export class CirculosHttp implements RepositorioDeCirculos {
  private readonly api: ClienteHttp

  constructor(api: ClienteHttp) {
    this.api = api
  }

  async obter(crianca: string): Promise<Circulo> {
    const base = circuloDe(crianca)
    const [circulo, convites] = await Promise.all([
      this.api.ler<CirculoDaApi>(base),
      this.api.ler<ConviteEmitidoDaApi[]>(`${base}/convites`),
    ])
    // Só o gestor pode ler os pedidos.
    const pedidos = circulo.souGestor
      ? await this.api.ler<PedidoDaApi[]>(`${base}/solicitacoes`)
      : []
    return {
      souGestor: circulo.souGestor,
      podeSair: circulo.possoSair,
      membros: circulo.membros.map((m) => ({
        id: m.usuarioId,
        nome: m.nome,
        papel: papelDe[m.papel],
        detalhe: m.profissao ?? m.parentesco ?? '',
        foto: fotoDe(this.api, m),
        ...m.acoes,
      })),
      convites: convites
        .filter(({ status }) => status === 'PENDENTE_ACEITE')
        .map(({ id, papel, email, expiraEm }) => ({
          id,
          papel: papelDe[papel],
          email: email ?? '',
          ate: diaDe(expiraEm),
        })),
      pedidos: pedidos.map(({ id, papel, parentesco, solicitante }) => ({
        id,
        nome: solicitante.nome,
        papel: papelDe[papel],
        detalhe: solicitante.profissao ?? parentesco ?? solicitante.email,
        foto: fotoDe(this.api, solicitante),
      })),
    }
  }

  async convidar(crianca: string, { papel, email }: NovoConvite) {
    const { codigo, expiraEm } = await this.api.alterar<
      ConviteEmitidoDaApi & { codigo: string }
    >('POST', `${circuloDe(crianca)}/convites`, {
      papel: papelDaApi[papel],
      ...(email && { email }),
    })
    return { codigo, ate: diaDe(expiraEm) }
  }

  cancelarConvite(crianca: string, convite: string) {
    return this.api.alterar(
      'DELETE',
      `${circuloDe(crianca)}/convites/${convite}`,
    )
  }

  responderPedido(crianca: string, pedido: string, aprovar: boolean) {
    return this.api.alterar(
      'PATCH',
      `${circuloDe(crianca)}/solicitacoes/${pedido}`,
      { aprovar },
    )
  }

  remover(crianca: string, membro: string) {
    return this.api.alterar('DELETE', `${circuloDe(crianca)}/membros/${membro}`)
  }

  passarGestao(crianca: string, membro: string) {
    return this.api.alterar('PUT', `${circuloDe(crianca)}/gestao`, {
      usuarioId: membro,
    })
  }

  sair(crianca: string) {
    return this.api.alterar('DELETE', `${circuloDe(crianca)}/membros/me`)
  }
}
