import type { ClienteHttp } from '~/shared/infrastructure/ClienteHttp'
import {
  autoriaDe,
  descreverAtividade,
  nomeDoTipo,
  type AtividadeDaApi,
  type SessaoDaApi,
} from '~/shared/infrastructure/contrato'
import {
  diaCurto,
  diaEHora,
  folhinha,
  quandoFoi,
  somarMinutos,
} from '~/shared/lib/datas'
import type {
  AtividadeDaEquipe,
  AtividadeDaFamilia,
  SessaoDaEquipe,
  SessaoDaFamilia,
  TipoDeAtividade,
} from '../../domain/ficha'

/** O que está marcado e o que aconteceu há pouco com a criança. */
export interface Novidades {
  sessoes: SessaoDaApi[]
  atividades: AtividadeDaApi[]
}

const QUANTAS_SESSOES = 3
export const ATIVIDADES_NA_FICHA = { equipe: 4, familia: 3 }

export async function lerNovidades(
  api: ClienteHttp,
  criancaId: string,
  limite: number,
): Promise<Novidades> {
  const [sessoes, atividades] = await Promise.all([
    api.ler<SessaoDaApi[]>('/sessoes', {
      criancaId,
      de: new Date().toISOString(),
      status: 'AGENDADA',
      limite: QUANTAS_SESSOES,
    }),
    api.ler<AtividadeDaApi[]>('/atividades', { criancaId, limite }),
  ])
  return { sessoes, atividades }
}

const tipoDoRecurso: Record<string, TipoDeAtividade> = {
  SESSAO: 'sessao',
  ANOTACAO: 'anotacao',
  META: 'meta',
}

function paraAtividade(atividade: AtividadeDaApi, hoje: string) {
  const { dia, hora } = quandoFoi(atividade.data, hoje)
  return {
    id: atividade.id,
    tipo: tipoDoRecurso[atividade.recurso.tipo] ?? 'familia',
    ...descreverAtividade(atividade),
    quando: `${dia}  •  ${hora}`,
  }
}

type Endereco = Pick<ClienteHttp, 'enderecoDe'>

export const novidadesDaEquipe = (
  { sessoes, atividades }: Novidades,
  api: Endereco,
  hoje: string,
): { sessoes: SessaoDaEquipe[]; atividades: AtividadeDaEquipe[] } => ({
  sessoes: sessoes.map((sessao) => {
    const { dia, hora } = diaEHora(sessao.inicio)
    const { nome, foto } = autoriaDe(sessao.profissional, api)
    const [semana, data] = diaCurto(dia).split(', ')
    return {
      id: sessao.id,
      hora,
      data: `${semana!.slice(0, 3)}, ${data}`,
      nome,
      tipo: nomeDoTipo[sessao.tipo],
      foto,
    }
  }),
  atividades: atividades.map((atividade) => {
    const { titulo, ...resto } = paraAtividade(atividade, hoje)
    return { ...resto, titulo: [titulo] }
  }),
})

export const novidadesDaFamilia = (
  { sessoes, atividades }: Novidades,
  api: Endereco,
  hoje: string,
): { sessoes: SessaoDaFamilia[]; atividades: AtividadeDaFamilia[] } => ({
  sessoes: sessoes.map((sessao) => {
    const { dia, hora } = diaEHora(sessao.inicio)
    const { semana, numero, mes } = folhinha(dia)
    const { nome, foto } = autoriaDe(sessao.profissional, api)
    const online = sessao.modalidade === 'ONLINE'
    return {
      id: sessao.id,
      dia: [semana, numero],
      mes,
      horario: `${hora} – ${somarMinutos(hora, sessao.duracao)}`,
      area: nomeDoTipo[sessao.tipo],
      nome,
      foto,
      local: sessao.local ?? (online ? 'Online' : 'Presencial'),
      online,
    }
  }),
  atividades: atividades.map((atividade) => paraAtividade(atividade, hoje)),
})
