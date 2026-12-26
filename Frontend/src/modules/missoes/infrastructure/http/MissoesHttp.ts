import type { ClienteHttp } from '~/shared/infrastructure/ClienteHttp'
import {
  autoriaDe,
  temaDe,
  type CategoriaDaApi,
  type ProfissionalCitado,
} from '~/shared/infrastructure/contrato'
import { diaEHora, periodoPorExtenso, quandoFoi } from '~/shared/lib/datas'
import {
  montarSemana,
  type Missao,
  type MissaoAnterior,
  type ModeloDeMissao,
  type NovaMissao,
  type Recado,
  type Resposta,
} from '../../domain/missao'
import type { RepositorioDeMissoes } from '../../domain/RepositorioDeMissoes'

type RespostaDaApi = 'CONSEGUIU' | 'COM_AJUDA' | 'NAO_DEU'

interface AtividadeDaApi {
  titulo: string
  quando: string
  passos: string[]
  motivo: string | null
}

interface MetaDaMissao {
  titulo: string
  categoria: CategoriaDaApi
}

interface RecadoDaApi {
  id: string
  texto: string
  criadoEm: string
  autor: { nome: string; parentesco: string | null } | null
  podeApagar: boolean
}

interface MissaoDaApi extends AtividadeDaApi {
  id: string
  meta: MetaDaMissao
  autor: ProfissionalCitado
  recados: RecadoDaApi[]
  respostas: Array<{ dia: string; resposta: RespostaDaApi }>
}

interface MissoesDaCrianca {
  hoje: string
  atual: MissaoDaApi | null
  anteriores: Array<{
    id: string
    titulo: string
    meta: MetaDaMissao
    enviadaEm: string
    encerradaEm: string
    respondidos: number
    conseguiu: number
    recados: RecadoDaApi[]
  }>
}

const respostaDe: Record<RespostaDaApi, Resposta> = {
  CONSEGUIU: 'conseguiu',
  COM_AJUDA: 'ajuda',
  NAO_DEU: 'nao-deu',
}

const paraResposta: Record<Resposta, RespostaDaApi> = {
  conseguiu: 'CONSEGUIU',
  ajuda: 'COM_AJUDA',
  'nao-deu': 'NAO_DEU',
}

const daCrianca = (id: string) => `/criancas/${encodeURIComponent(id)}/missoes`
const caminhoDe = (id: string) => `/missoes/${encodeURIComponent(id)}`

const paraRecado = (
  { id, texto, criadoEm, autor, podeApagar }: RecadoDaApi,
  hoje: string,
): Recado => ({
  id,
  texto,
  ...quandoFoi(criadoEm, hoje),
  quem: autor
    ? [autor.nome.split(' ')[0], autor.parentesco?.toLowerCase()]
        .filter(Boolean)
        .join(', ')
    : undefined,
  podeApagar,
})

export class MissoesHttp implements RepositorioDeMissoes {
  private readonly api: ClienteHttp

  constructor(api: ClienteHttp) {
    this.api = api
  }

  async obterAtual(crianca: string): Promise<Missao | null> {
    const { atual, hoje } = await this.api.ler<MissoesDaCrianca>(
      daCrianca(crianca),
    )
    if (!atual) return null
    const autor = autoriaDe(atual.autor, this.api)
    return {
      id: atual.id,
      titulo: atual.titulo,
      quando: atual.quando,
      passos: atual.passos,
      porque: atual.motivo ?? '',
      meta: atual.meta.titulo,
      tema: temaDe[atual.meta.categoria],
      autor: autor.nome,
      autorFoto: autor.foto,
      recados: atual.recados.map((recado) => paraRecado(recado, hoje)),
      // O dia vem da API: a resposta é guardada no dia dela, não no do aparelho.
      ...montarSemana(
        hoje,
        new Map(
          atual.respostas.map(({ dia, resposta }) => [
            dia,
            respostaDe[resposta],
          ]),
        ),
      ),
    }
  }

  async listarAnteriores(crianca: string) {
    const { anteriores, hoje } = await this.api.ler<MissoesDaCrianca>(
      daCrianca(crianca),
    )
    return anteriores.map((missao): MissaoAnterior => ({
      id: missao.id,
      titulo: missao.titulo,
      meta: missao.meta.titulo,
      semana: periodoPorExtenso(
        diaEHora(missao.enviadaEm).dia,
        diaEHora(missao.encerradaEm).dia,
      ),
      respondidos: missao.respondidos,
      conseguiu: missao.conseguiu,
      recados: missao.recados.map((recado) => paraRecado(recado, hoje)),
    }))
  }

  async listarModelos() {
    const modelos =
      await this.api.ler<Array<AtividadeDaApi & { categoria: CategoriaDaApi }>>(
        '/missoes/modelos',
      )
    return modelos.map((modelo): ModeloDeMissao => ({
      titulo: modelo.titulo,
      quando: modelo.quando,
      passos: modelo.passos,
      porque: modelo.motivo ?? '',
      tema: temaDe[modelo.categoria],
    }))
  }

  async responderHoje(missao: string, resposta?: Resposta) {
    const caminho = `${caminhoDe(missao)}/respostas/hoje`
    if (resposta)
      await this.api.alterar('PUT', caminho, {
        resposta: paraResposta[resposta],
      })
    else await this.api.alterar('DELETE', caminho)
  }

  async deixarRecado(missao: string, texto: string) {
    await this.api.alterar('POST', `${caminhoDe(missao)}/recados`, { texto })
  }

  async apagarRecado(missao: string, recado: string) {
    await this.api.alterar(
      'DELETE',
      `${caminhoDe(missao)}/recados/${encodeURIComponent(recado)}`,
    )
  }

  enviar({ crianca, meta, titulo, quando, passos, porque }: NovaMissao) {
    return this.api.alterar<{ id: string }>('POST', daCrianca(crianca), {
      metaId: meta.id,
      titulo,
      quando,
      passos,
      motivo: porque || null,
    })
  }
}
