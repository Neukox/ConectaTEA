import type { Relogio } from '~/shared/domain/relogio'
import type { ClienteHttp } from '~/shared/infrastructure/ClienteHttp'
import { fotoDe } from '~/shared/infrastructure/contrato'
import { idadeEm } from '~/shared/lib/datas'
import type { Arquivo } from '../../domain/Arquivo'
import type { EditorDeCadastro, MudancaNoCadastro } from '../../domain/cadastro'
import { idadePorExtenso, type NovaCrianca } from '../../domain/crianca'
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
    return {
      cadastro: paraCadastro(crianca),
      status: statusDe(crianca),
      foto: {
        endereco: fotoDe(crianca, this.api),
        enviada: crianca.fotoUrl !== null,
      },
    }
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

  async trocarFoto(id: string, foto: File) {
    await this.api.alterar('PUT', `${caminhoDe(id)}/foto`, foto)
  }

  async removerFoto(id: string) {
    await this.api.alterar('DELETE', `${caminhoDe(id)}/foto`)
  }
}

export class ArquivoHttp implements Arquivo {
  private readonly api: ClienteHttp
  private readonly relogio: Relogio

  constructor(api: ClienteHttp, relogio: Relogio) {
    this.api = api
    this.relogio = relogio
  }

  async listar() {
    const criancas = await this.api.ler<CriancaResumidaDaApi[]>('/criancas', {
      arquivadas: true,
    })
    return criancas.map((crianca) => ({
      id: crianca.id,
      nome: crianca.nome,
      idade: idadePorExtenso(
        idadeEm(crianca.dataNascimento, this.relogio.hoje()),
      ),
      foto: fotoDe(crianca, this.api),
    }))
  }

  arquivar(id: string, motivo: string) {
    return this.mudar(id, true, motivo)
  }

  reativar(id: string, motivo: string) {
    return this.mudar(id, false, motivo)
  }

  private async mudar(id: string, arquivada: boolean, motivo: string) {
    await this.api.alterar('PATCH', `${caminhoDe(id)}/arquivamento`, {
      arquivada,
      motivo,
    })
  }
}
