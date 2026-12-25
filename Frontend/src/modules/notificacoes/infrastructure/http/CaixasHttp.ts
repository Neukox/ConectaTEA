import type { Relogio } from '~/shared/domain/relogio'
import type { ClienteHttp } from '~/shared/infrastructure/ClienteHttp'
import { fotoDe } from '~/shared/infrastructure/contrato'
import { quandoFoi } from '~/shared/lib/datas'
import type {
  CaixaDeNotificacoes,
  CaixasDeNotificacoes,
} from '../../domain/CaixaDeNotificacoes'
import type {
  Assunto,
  AvisoDaFamilia,
  Notificacao,
  NotificacaoDaEquipe,
} from '../../domain/notificacao'

export interface NotificacaoDaApi {
  id: string
  tipo: string
  titulo: string
  lida: boolean
  criadaEm: string
  ator: { nome: string; fotoUrl: string | null } | null
  crianca: { id: string; nome: string }
  recurso: { tipo: string; id: string } | null
}

const MAXIMO = 100

const assuntoDe: Record<string, Assunto> = {
  ANOTACAO: 'anotacao',
  SESSAO: 'sessao',
  META: 'meta',
  MISSAO: 'missao',
  PASSAPORTE: 'passaporte',
}

/** O que a pessoa fez, com o objeto em destaque: "Ana *agendou uma sessão*". */
const acaoDe: Record<string, string> = {
  ANOTACAO_CRIADA: 'compartilhou uma nova *anotação*',
  ANOTACAO_COMPARTILHADA: 'compartilhou uma *anotação*',
  ANOTACAO_EDITADA: 'atualizou uma *anotação compartilhada*',
  SESSAO_AGENDADA: 'agendou uma *sessão*',
  SESSAO_REAGENDADA: 'mudou o horário de uma *sessão*',
  SESSAO_REALIZADA: 'registrou uma *sessão*',
  SESSAO_CANCELADA: 'cancelou uma *sessão*',
  SESSAO_FALTA: 'registrou uma *falta*',
  SESSAO_RESTAURADA: 'manteve uma *sessão* na agenda',
  META_CRIADA: 'criou uma *meta*',
  META_PROGRESSO: 'atualizou uma *meta*',
  META_CONCLUIDA: 'concluiu uma *meta*',
  META_PAUSADA: 'pausou uma *meta*',
  META_RETOMADA: 'retomou uma *meta*',
  META_REABERTA: 'reabriu uma *meta*',
  MISSAO_ENVIADA: 'enviou a *missão da semana*',
  MISSAO_RECADO: 'deixou um *recado* na missão',
}

const tituloDoAviso: Record<string, string> = {
  ANOTACAO_CRIADA: 'Nova anotação compartilhada',
  ANOTACAO_COMPARTILHADA: 'Nova anotação compartilhada',
  ANOTACAO_EDITADA: 'Anotação compartilhada atualizada',
}

/** Um asterisco escrito por alguém não pode virar negrito. */
const limpo = (texto: string) => texto.replaceAll('*', '')

function tipoVisual({ tipo, recurso }: NotificacaoDaApi) {
  if (tipo === 'ANOTACAO_EDITADA') return 'atualizada'
  const assunto = assuntoDe[recurso?.tipo ?? '']
  if (assunto === 'anotacao') return 'nova'
  if (assunto === 'sessao') return 'sessao'
  return assunto === 'meta' || assunto === 'missao' ? 'meta' : 'equipe'
}

class CaixaHttp<N extends Notificacao> implements CaixaDeNotificacoes<N> {
  readonly antigas = 0
  private readonly api: ClienteHttp
  private readonly traduzir: (dados: NotificacaoDaApi) => N

  constructor(api: ClienteHttp, traduzir: (dados: NotificacaoDaApi) => N) {
    this.api = api
    this.traduzir = traduzir
  }

  async listar() {
    const lista = await this.api.ler<NotificacaoDaApi[]>('/notificacoes', {
      limite: MAXIMO,
    })
    return lista.map(this.traduzir)
  }

  async marcarComoLida(id: string) {
    await this.api.alterar('PATCH', `/notificacoes/${encodeURIComponent(id)}`, {
      lida: true,
    })
  }

  async marcarTodasComoLidas() {
    await this.api.alterar('POST', '/notificacoes/leitura')
  }

  async limparLidas() {
    await this.api.alterar('POST', '/notificacoes/limpeza')
  }

  async restaurar(antes: N[]) {
    for (const lidas of [true, false]) {
      const ids = antes.filter((n) => n.lida === lidas).map((n) => n.id)
      if (ids.length)
        await this.api.alterar('POST', '/notificacoes/restauracao', {
          ids,
          naoLidas: !lidas,
        })
    }
  }
}

export function criarCaixasHttp(
  api: ClienteHttp,
  relogio: Relogio,
): CaixasDeNotificacoes {
  const comum = (dados: NotificacaoDaApi) => ({
    id: dados.id,
    lida: dados.lida,
    ...quandoFoi(dados.criadaEm, relogio.hoje()),
    sobre: {
      assunto: assuntoDe[dados.recurso?.tipo ?? ''] ?? ('crianca' as const),
      crianca: dados.crianca.id,
    },
  })

  const paraEquipe = (dados: NotificacaoDaApi): NotificacaoDaEquipe => {
    const { ator, crianca } = dados
    const acao = ator && acaoDe[dados.tipo]
    const nome = limpo(crianca.nome)
    const titulo = limpo(dados.titulo)
    return {
      ...comum(dados),
      tipo: tipoVisual(dados),
      foto: fotoDe(ator ?? { nome: crianca.nome, fotoUrl: null }, api),
      titulo: acao
        ? [`*${limpo(ator.nome)}* ${acao}`, `sobre *${nome}.*`]
        : [`*${titulo}*`],
      texto: [acao ? titulo : `Sobre ${nome}.`],
    }
  }

  const paraFamilia = (dados: NotificacaoDaApi): AvisoDaFamilia => {
    const { ator } = dados
    const nome = limpo(dados.crianca.nome)
    const titulo = tituloDoAviso[dados.tipo]
    return {
      ...comum(dados),
      tipo: tipoVisual(dados),
      titulo: titulo ?? limpo(dados.titulo),
      texto: [
        ator ? `*${limpo(ator.nome)}*, sobre ${nome}.` : `Sobre ${nome}.`,
      ],
      nota: titulo && limpo(dados.titulo),
    }
  }

  return {
    profissional: new CaixaHttp(api, paraEquipe),
    responsavel: new CaixaHttp(api, paraFamilia),
  }
}
