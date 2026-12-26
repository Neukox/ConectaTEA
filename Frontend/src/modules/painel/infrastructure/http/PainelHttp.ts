import type { Relogio } from '~/shared/domain/relogio'
import type { ClienteHttp } from '~/shared/infrastructure/ClienteHttp'
import {
  autoriaDe,
  descreverAtividade,
  nomeDoTipo,
  type AtividadeDaApi,
  type SessaoDaApi,
} from '~/shared/infrastructure/contrato'
import { diaEHora, quandoFoi, somarMinutos } from '~/shared/lib/datas'
import type {
  AtividadeRecente,
  ProximaSessao,
  ResumoDaFamilia,
} from '../../domain/painel'
import type { ServicoDoPainel } from '../../domain/ServicoDoPainel'

interface PainelDaApi {
  criancas: number
  metasAtivas: number
  sessoesDaSemana: number
}

const QUANTAS_ATIVIDADES = 4

function tipoDe({ tipo, recurso }: AtividadeDaApi): AtividadeRecente['tipo'] {
  if (tipo === 'META_PROGRESSO') return 'progresso'
  if (recurso.tipo === 'ANOTACAO') return 'anotacao'
  if (recurso.tipo === 'SESSAO') return 'sessao'
  return recurso.tipo === 'META' ? 'meta' : 'progresso'
}

export class PainelHttp implements ServicoDoPainel {
  private readonly api: ClienteHttp
  private readonly relogio: Relogio

  constructor(api: ClienteHttp, relogio: Relogio) {
    this.api = api
    this.relogio = relogio
  }

  async obterResumoDaEquipe() {
    const { criancas, metasAtivas, sessoesDaSemana } =
      await this.api.ler<PainelDaApi>('/painel')
    return {
      criancas,
      metasAtivas,
      sessoesDaSemana,
      notaDasNotificacoes: 'ainda não lidas',
      periodos: [],
    }
  }

  async obterResumoDaFamilia(criancaId: string): Promise<ResumoDaFamilia> {
    const [[proxima], atividades] = await Promise.all([
      this.api.ler<SessaoDaApi[]>('/sessoes', {
        criancaId,
        de: new Date().toISOString(),
        status: 'AGENDADA',
        limite: 1,
      }),
      this.api.ler<AtividadeDaApi[]>('/atividades', {
        criancaId,
        limite: QUANTAS_ATIVIDADES,
      }),
    ])
    const hoje = this.relogio.hoje()
    return {
      proximaSessao: proxima ? this.paraSessao(proxima) : null,
      atividades: atividades.map((atividade) => ({
        id: atividade.id,
        tipo: tipoDe(atividade),
        ...descreverAtividade(atividade),
        ...quandoFoi(atividade.data, hoje),
      })),
    }
  }

  private paraSessao(sessao: SessaoDaApi): ProximaSessao {
    const { dia, hora } = diaEHora(sessao.inicio)
    const { nome, area } = autoriaDe(sessao.profissional, this.api)
    return {
      id: sessao.id,
      data: dia,
      titulo: nomeDoTipo[sessao.tipo],
      horario: `${hora} – ${somarMinutos(hora, sessao.duracao)}`,
      profissional: nome,
      area,
    }
  }
}
