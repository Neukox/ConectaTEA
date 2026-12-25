import type { ClienteHttp } from '~/shared/infrastructure/ClienteHttp'
import {
  temaDe,
  type AtividadeDaApi,
  type CategoriaDaApi,
} from '~/shared/infrastructure/contrato'
import { diaEHora, diaMesAno, mesEAno } from '~/shared/lib/datas'
import { habilidade } from '../../domain/habilidades'
import type { Medicao } from '../../domain/historico'
import type { RepositorioDeProgresso } from '../../domain/RepositorioDeProgresso'
import type { ResumoDoProgresso } from '../../domain/resumo'

interface HistoricoDaApi {
  /** `AAAA-MM`. */
  meses: string[]
  habilidades: Array<{ categoria: CategoriaDaApi; valores: Medicao[] }>
  geral: Medicao[]
  sessoes: number[]
  anotacoes: number[]
}

interface MetaDaApi {
  id: string
  titulo: string
  categoria: CategoriaDaApi
  status: 'EM_ANDAMENTO' | 'PAUSADA' | 'CONCLUIDA'
  progresso: number
}

const AVANCOS = ['META_PROGRESSO', 'META_CONCLUIDA']
const QUANTOS = 4

export class ProgressoHttp implements RepositorioDeProgresso {
  private readonly api: ClienteHttp

  constructor(api: ClienteHttp) {
    this.api = api
  }

  async obterHistorico(criancaId: string) {
    const historico = await this.api.ler<HistoricoDaApi>(
      '/progresso/historico',
      { criancaId, meses: 6 },
    )
    return {
      meses: historico.meses.map(mesEAno),
      habilidades: historico.habilidades.map(({ categoria, valores }) =>
        habilidade(temaDe[categoria], valores),
      ),
      geral: historico.geral,
      sessoes: historico.sessoes,
      anotacoes: historico.anotacoes,
    }
  }

  async obterResumo(criancaId: string): Promise<ResumoDoProgresso> {
    const [metas, atividades] = await Promise.all([
      this.api.ler<MetaDaApi[]>('/metas', { criancaId }),
      this.api.ler<AtividadeDaApi[]>('/atividades', { criancaId, limite: 50 }),
    ])
    const em = (status: MetaDaApi['status']) =>
      metas.filter((meta) => meta.status === status)
    const andamento = em('EM_ANDAMENTO')
    const pausadas = em('PAUSADA').length
    const metaDe = new Map(metas.map((meta) => [meta.id, meta]))
    return {
      indicadores: {
        ativas: andamento.length + pausadas,
        emProgresso: andamento.filter(({ progresso }) => progresso > 0).length,
        concluidas: em('CONCLUIDA').length,
        pausadas,
      },
      metas: [...andamento]
        .sort((a, b) => b.progresso - a.progresso)
        .slice(0, QUANTOS)
        .map(({ id, titulo, categoria, progresso }) => ({
          id,
          nome: titulo,
          tema: temaDe[categoria],
          valor: progresso,
        })),
      marcos: atividades
        .filter(({ tipo }) => AVANCOS.includes(tipo))
        .slice(0, QUANTOS)
        .reverse()
        .map(({ id, titulo, data, recurso }) => ({
          id,
          data: diaMesAno(diaEHora(data).dia),
          texto: [titulo],
          tema: temaDe[metaDe.get(recurso.id)?.categoria ?? 'COMUNICACAO'],
        })),
    }
  }
}
