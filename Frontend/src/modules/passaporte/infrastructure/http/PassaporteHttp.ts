import { FalhaDoServidor } from '~/shared/application/FalhaDoServidor'
import type { ClienteHttp } from '~/shared/infrastructure/ClienteHttp'
import { chamar } from '~/shared/lib/chamar'
import { dataLonga, diaEHora } from '~/shared/lib/datas'
import { retrato } from '~/shared/lib/retrato'
import type {
  Destino,
  IdSecao,
  LinkDoPassaporte,
  MudancaDeSecao,
  PassaporteAberto,
} from '../../domain/passaporte'
import type {
  LeitorDePassaporte,
  RepositorioDeLinks,
  RepositorioDePassaporte,
} from '../../domain/RepositorioDePassaporte'

/** A API usa os mesmos nomes de seção, em maiúsculas. */
type SecaoNaApi = Uppercase<IdSecao>

interface SecaoDaApi {
  secao: SecaoNaApi
  itens: string[]
  visivel: boolean
}

type DestinoNaApi = 'ESCOLA' | 'NOVO_PROFISSIONAL' | 'FAMILIAR_OU_CUIDADOR'

interface LinkDaApi {
  id: string
  destino: DestinoNaApi
  codigoFinal: string
  expiraEm: string
  encerradoEm: string | null
}

interface PassaporteAbertoDaApi {
  primeiroNome: string
  idade: number
  foto: string | null
  secoes: Array<Omit<SecaoDaApi, 'visivel'>>
}

const paraDestino: Record<Destino, DestinoNaApi> = {
  Escola: 'ESCOLA',
  'Novo profissional': 'NOVO_PROFISSIONAL',
  'Familiar ou cuidador': 'FAMILIAR_OU_CUIDADOR',
}
const destinoDe = (destino: DestinoNaApi) =>
  (Object.keys(paraDestino) as Destino[]).find(
    (nome) => paraDestino[nome] === destino,
  )!

const idDe = (secao: SecaoNaApi) => secao.toLowerCase() as IdSecao
const passaporteDe = (crianca: string) =>
  `/criancas/${encodeURIComponent(crianca)}/passaporte`

export class PassaporteHttp implements RepositorioDePassaporte {
  private readonly api: ClienteHttp

  constructor(api: ClienteHttp) {
    this.api = api
  }

  async listarSecoes(crianca: string) {
    const { secoes } = await this.api.ler<{ secoes: SecaoDaApi[] }>(
      passaporteDe(crianca),
    )
    return secoes.map(({ secao, itens, visivel }) => ({
      id: idDe(secao),
      itens,
      visivel,
    }))
  }

  async mudarSecao(crianca: string, id: IdSecao, mudanca: MudancaDeSecao) {
    await this.api.alterar(
      'PATCH',
      `${passaporteDe(crianca)}/secoes/${id.toUpperCase()}`,
      mudanca,
    )
  }
}

export class LinksHttp implements RepositorioDeLinks {
  private readonly api: ClienteHttp
  /** A API mostra o código uma única vez. Ele fica aqui só enquanto a página está aberta. */
  private readonly codigos = new Map<string, string>()
  private readonly enderecoDoCodigo: (codigo: string) => string

  constructor(api: ClienteHttp, enderecoDoCodigo: (codigo: string) => string) {
    this.api = api
    this.enderecoDoCodigo = enderecoDoCodigo
  }

  async listar(crianca: string) {
    const links = await this.api.ler<LinkDaApi[]>(this.caminho(crianca))
    return links
      .filter(
        ({ encerradoEm, expiraEm }) =>
          !encerradoEm && new Date(expiraEm).getTime() > Date.now(),
      )
      .map((link) => this.traduzir(link))
  }

  async criar(crianca: string, destino: Destino, dias: number) {
    const { codigo, ...link } = await this.api.alterar<
      LinkDaApi & { codigo: string }
    >('POST', this.caminho(crianca), { destino: paraDestino[destino], dias })
    this.codigos.set(link.id, codigo)
    return this.traduzir(link)
  }

  encerrar(crianca: string, id: string) {
    return this.mudar(crianca, id, true)
  }

  reativar(crianca: string, id: string) {
    return this.mudar(crianca, id, false)
  }

  private async mudar(crianca: string, id: string, encerrado: boolean) {
    await this.api.alterar(
      'PATCH',
      `${this.caminho(crianca)}/${encodeURIComponent(id)}`,
      { encerrado },
    )
  }

  private caminho(crianca: string) {
    return `${passaporteDe(crianca)}/links`
  }

  private traduzir(link: LinkDaApi): LinkDoPassaporte {
    const codigo = this.codigos.get(link.id)
    return {
      id: link.id,
      codigo,
      final: link.codigoFinal,
      endereco: codigo && this.enderecoDoCodigo(codigo),
      destino: destinoDe(link.destino),
      ate: dataLonga(diaEHora(link.expiraEm).dia),
    }
  }
}

export class LeitorHttp implements LeitorDePassaporte {
  private readonly api: ClienteHttp

  constructor(api: ClienteHttp) {
    this.api = api
  }

  async abrir(codigo: string): Promise<PassaporteAberto | null> {
    try {
      const aberto = await this.api.alterar<PassaporteAbertoDaApi>(
        'POST',
        '/passaporte-publico',
        { codigo },
      )
      const nome = aberto.primeiroNome
      return {
        // Quem abre o link não recebe o gênero, então o nome vai sem artigo.
        ...chamar({ nome, genero: '' }),
        anos: aberto.idade,
        foto: aberto.foto ?? retrato(nome),
        secoes: aberto.secoes.map(({ secao, itens }) => ({
          id: idDe(secao),
          itens,
          visivel: true,
        })),
        aviso:
          'Compartilhado pela família. Use só para o cuidado e não repasse.',
      }
    } catch (erro) {
      if (erro instanceof FalhaDoServidor && erro.status === 404) return null
      throw erro
    }
  }
}
