import type { Relogio } from '~/shared/domain/relogio'
import type { ClienteHttp } from '~/shared/infrastructure/ClienteHttp'
import type { EditorDeCadastro, MudancaNoCadastro } from '../../domain/cadastro'
import type { NovaCrianca } from '../../domain/crianca'
import type {
  RepositorioDeCriancas,
  RepositorioDeCriancasDaFamilia,
} from '../../domain/RepositorioDeCriancas'
import type {
  CirculoDaApi,
  CriancaDaApi,
  CriancaResumidaDaApi,
} from './contrato'
import { ATIVIDADES_NA_FICHA, lerNovidades } from './novidades'
import {
  paraAlteracao,
  paraCadastro,
  paraCrianca,
  paraCriancaDaFamilia,
  paraFichaDaEquipe,
  paraFichaDaFamilia,
  paraStatusDaApi,
  statusDe,
  type Contexto,
} from './traducao'

const caminhoDe = (id: string) => `/criancas/${encodeURIComponent(id)}`

/** Leituras que a equipe e a família fazem do mesmo jeito. */
class LeituraDeCriancas {
  protected readonly api: ClienteHttp
  private readonly relogio: Relogio

  constructor(api: ClienteHttp, relogio: Relogio) {
    this.api = api
    this.relogio = relogio
  }

  protected contexto(): Contexto {
    return {
      hoje: this.relogio.hoje(),
      enderecoDe: (caminho) => this.api.enderecoDe(caminho),
    }
  }

  protected lerLista() {
    return this.api.ler<CriancaResumidaDaApi[]>('/criancas')
  }

  protected lerFicha(id: string, atividades: number) {
    return Promise.all([
      this.api.ler<CriancaDaApi>(caminhoDe(id)),
      this.api.ler<CirculoDaApi>(`${caminhoDe(id)}/circulo`),
      lerNovidades(this.api, id, atividades),
    ])
  }
}

export class CriancasHttp
  extends LeituraDeCriancas
  implements RepositorioDeCriancas
{
  async listar() {
    const contexto = this.contexto()
    return (await this.lerLista()).map((c) => paraCrianca(c, contexto))
  }

  cadastrar({ nome, nascimento, area }: NovaCrianca) {
    return this.api.alterar<{ id: string }>('POST', '/criancas', {
      nome,
      dataNascimento: nascimento,
      areasApoio: [area],
    })
  }

  async obterFicha(id: string) {
    const partes = await this.lerFicha(id, ATIVIDADES_NA_FICHA.equipe)
    return paraFichaDaEquipe(...partes, this.contexto())
  }
}

export class CriancasDaFamiliaHttp
  extends LeituraDeCriancas
  implements RepositorioDeCriancasDaFamilia
{
  async listar() {
    const contexto = this.contexto()
    return (await this.lerLista()).map((c) => paraCriancaDaFamilia(c, contexto))
  }

  async obterFicha(id: string) {
    const partes = await this.lerFicha(id, ATIVIDADES_NA_FICHA.familia)
    return paraFichaDaFamilia(...partes, this.contexto())
  }
}

export class CadastroHttp implements EditorDeCadastro {
  private readonly api: ClienteHttp

  constructor(api: ClienteHttp) {
    this.api = api
  }

  async abrir(id: string) {
    const crianca = await this.api.ler<CriancaDaApi>(caminhoDe(id))
    return { cadastro: paraCadastro(crianca), status: statusDe(crianca) }
  }

  async salvar(id: string, { campos, situacao }: MudancaNoCadastro) {
    if (Object.keys(campos).length)
      await this.api.alterar('PATCH', caminhoDe(id), paraAlteracao(campos))
    if (situacao)
      await this.api.alterar('PATCH', `${caminhoDe(id)}/status`, {
        status: paraStatusDaApi(situacao.status),
        motivo: situacao.motivo,
      })
  }
}
