import type { Relogio } from '~/shared/domain/relogio'
import type { ClienteHttp } from '~/shared/infrastructure/ClienteHttp'
import {
  categoriaDe,
  temaDe,
  type CategoriaDaApi,
} from '~/shared/infrastructure/contrato'
import {
  areaDoTema,
  proximosPrazos,
  type ConteudoDaMeta,
  type Meta,
  type NovaMeta,
  type Situacao,
  type StatusMeta,
} from '../../domain/meta'
import type { RepositorioDeMetas } from '../../domain/RepositorioDeMetas'

type StatusDaApi = 'EM_ANDAMENTO' | 'PAUSADA' | 'CONCLUIDA'

interface MetaDaApi {
  id: string
  titulo: string
  descricao: string | null
  categoria: CategoriaDaApi
  status: StatusDaApi
  progresso: number
  dataFim: string
  motivoPausa: string | null
  podeEditar: boolean
}

interface ContagemDaApi {
  emAndamento: number
  pausadas: number
  concluidas: number
}

const paraConteudo = ({ titulo, texto, tema, prazo }: ConteudoDaMeta) => ({
  titulo,
  descricao: texto,
  categoria: categoriaDe(tema),
  dataFim: prazo,
})

const statusDe: Record<StatusDaApi, StatusMeta> = {
  EM_ANDAMENTO: 'Em andamento',
  PAUSADA: 'Pausada',
  CONCLUIDA: 'Concluída',
}

function paraMeta(dados: MetaDaApi): Meta {
  const tema = temaDe[dados.categoria]
  return {
    id: dados.id,
    titulo: dados.titulo,
    texto: dados.descricao ? [dados.descricao] : [],
    area: areaDoTema[tema],
    tema,
    status: statusDe[dados.status],
    prazo: dados.dataFim,
    valor: dados.progresso,
    podeEditar: dados.podeEditar,
    motivoDaPausa: dados.motivoPausa ?? undefined,
  }
}

export class MetasHttp implements RepositorioDeMetas {
  private readonly api: ClienteHttp
  private readonly relogio: Relogio

  constructor(api: ClienteHttp, relogio: Relogio) {
    this.api = api
    this.relogio = relogio
  }

  async listar(criancaId: string) {
    const metas = await this.api.ler<MetaDaApi[]>('/metas', { criancaId })
    return metas.map(paraMeta)
  }

  async listarPrazos(crianca: string) {
    return proximosPrazos(await this.listar(crianca), this.relogio.hoje())
  }

  async contarTodas() {
    const total = await this.api.ler<ContagemDaApi>('/metas/resumo')
    return {
      'Em andamento': total.emAndamento,
      Concluída: total.concluidas,
      Pausada: total.pausadas,
    }
  }

  async criar({ crianca, ...conteudo }: NovaMeta) {
    return paraMeta(
      await this.api.alterar<MetaDaApi>('POST', '/metas', {
        criancaId: crianca,
        ...paraConteudo(conteudo),
        prioridade: 'MEDIA',
        dataInicio: this.relogio.hoje(),
      }),
    )
  }

  async editar(id: string, conteudo: ConteudoDaMeta) {
    await this.api.alterar(
      'PATCH',
      `/metas/${encodeURIComponent(id)}`,
      paraConteudo(conteudo),
    )
  }

  /** Na API cada passagem é um pedido: só uma meta em andamento recebe progresso. */
  async mudar({ id, status, valor }: Meta, para: Situacao) {
    const passar = (acao: string, corpo = {}) =>
      this.api.alterar(
        'POST',
        `/metas/${encodeURIComponent(id)}/${acao}`,
        corpo,
      )

    if (status === 'Pausada' && para.status !== status) await passar('retomada')
    if (status === 'Concluída' && para.status !== status)
      await passar('reabertura')
    if (para.valor !== valor)
      await passar('progresso', { progresso: para.valor })
    if (para.status === status) return
    if (para.status === 'Pausada')
      await passar('pausa', { motivo: para.motivoDaPausa })
    if (para.status === 'Concluída') await passar('conclusao')
  }
}
