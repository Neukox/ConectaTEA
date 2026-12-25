import type { ClienteHttp } from '~/shared/infrastructure/ClienteHttp'
import { fotoDe } from '~/shared/infrastructure/contrato'
import type {
  Area,
  Conexao,
  FiltroDeProfissionais,
  Profissional,
} from '../../domain/profissional'
import type {
  DiretorioDeProfissionais,
  RedeDeConexoes,
} from '../../domain/RedeDeProfissionais'

interface PessoaDaApi {
  id: string
  nome: string
  profissao: string | null
  fotoUrl: string | null
}

interface ProfissionalDaApi extends PessoaDaApi {
  registroProfissional: string | null
  areas: Area[]
}

interface ConexaoDaApi {
  id: string
  status: 'PENDENTE' | 'ACEITO'
  /** Verdadeiro quando fui eu que pedi. */
  enviada: boolean
  profissional: PessoaDaApi
}

/** O que o diretório e as conexões mostram igual. */
const paraPessoa = (dados: PessoaDaApi, api: ClienteHttp) => ({
  id: dados.id,
  nome: dados.nome,
  profissao: dados.profissao ?? 'Profissional',
  foto: fotoDe(dados, api),
})

export class DiretorioHttp implements DiretorioDeProfissionais {
  private readonly api: ClienteHttp

  constructor(api: ClienteHttp) {
    this.api = api
  }

  async buscar({ texto, area }: FiltroDeProfissionais, pagina: number) {
    const [eu, { itens, temMais }] = await Promise.all([
      this.api.ler<{ id: string }>('/profissionais/me'),
      this.api.ler<{ itens: ProfissionalDaApi[]; temMais: boolean }>(
        '/profissionais',
        { busca: texto || undefined, areaId: area || undefined, pagina },
      ),
    ])
    return {
      itens: itens
        .filter(({ id }) => id !== eu.id)
        .map((dados): Profissional => ({
          ...paraPessoa(dados, this.api),
          registro: dados.registroProfissional ?? '',
          areas: dados.areas.map(({ nome }) => nome),
        })),
      temMais,
    }
  }

  listarAreas() {
    return this.api.ler<Area[]>('/areas-atuacao')
  }
}

export class ConexoesHttp implements RedeDeConexoes {
  private readonly api: ClienteHttp

  constructor(api: ClienteHttp) {
    this.api = api
  }

  async listar() {
    const conexoes = await this.api.ler<ConexaoDaApi[]>('/conexoes')
    return conexoes.map(({ id, status, enviada, profissional }): Conexao => ({
      id,
      situacao:
        status === 'ACEITO' ? 'aceita' : enviada ? 'enviada' : 'recebida',
      profissional: paraPessoa(profissional, this.api),
    }))
  }

  async pedir(profissionalId: string) {
    await this.api.alterar('POST', '/conexoes', { profissionalId })
  }

  async responder(id: string, aceitar: boolean) {
    await this.api.alterar('PATCH', `/conexoes/${encodeURIComponent(id)}`, {
      aceitar,
    })
  }

  async desfazer(id: string) {
    await this.api.alterar('DELETE', `/conexoes/${encodeURIComponent(id)}`)
  }
}
