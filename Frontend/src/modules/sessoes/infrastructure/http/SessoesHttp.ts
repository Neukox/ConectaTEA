import type { Relogio } from '~/shared/domain/relogio'
import type { ClienteHttp } from '~/shared/infrastructure/ClienteHttp'
import {
  autoriaDe,
  fotoDe,
  nomeDoTipo,
  type SessaoDaApi,
} from '~/shared/infrastructure/contrato'
import {
  diaCurto,
  diaEHora,
  emInstante,
  idadeEm,
  somarDias,
} from '~/shared/lib/datas'
import type { RepositorioDeSessoes } from '../../domain/RepositorioDeSessoes'
import {
  DURACAO_EM_MINUTOS,
  encerrada,
  horario,
  type NovaSessao,
  type ProximaSessao,
  type Registro,
  type Sessao,
  type StatusSessao,
  type TipoSessao,
} from '../../domain/sessao'

interface MetaDaApi {
  titulo: string
  crianca: { id: string }
}

const tipoDe: Record<SessaoDaApi['tipo'], TipoSessao> = {
  INDIVIDUAL: 'individual',
  GRUPO: 'grupo',
  OCUPACIONAL: 'ocupacional',
  FONOAUDIOLOGIA: 'fonoaudiologia',
  AVALIACAO: 'avaliacao',
}
const paraTipo = Object.fromEntries(
  Object.entries(tipoDe).map(([daApi, tipo]) => [tipo, daApi]),
) as Record<TipoSessao, SessaoDaApi['tipo']>

const DIAS_PASSADOS = 90
const DIAS_FUTUROS = 180
const MAXIMO = 500
const NO_PAINEL = 4
/** Mais do que isso não cabe em uma escolha rápida depois da sessão. */
const OBJETIVOS_SUGERIDOS = 6

const caminhoDe = (id: string) => `/sessoes/${encodeURIComponent(id)}`
const inicioDe = ({ inicio }: SessaoDaApi) => new Date(inicio).getTime()
const fimDe = (sessao: SessaoDaApi) =>
  inicioDe(sessao) + sessao.duracao * 60_000

function situacaoDe(sessao: SessaoDaApi, agora: number): StatusSessao {
  if (sessao.status === 'REALIZADA') return 'Concluída'
  if (sessao.status === 'NAO_COMPARECEU') return 'Faltou'
  if (agora < inicioDe(sessao)) return 'Agendada'
  return agora < fimDe(sessao) ? 'Em andamento' : 'A registrar'
}

export class SessoesHttp implements RepositorioDeSessoes {
  private readonly api: ClienteHttp
  private readonly relogio: Relogio

  constructor(api: ClienteHttp, relogio: Relogio) {
    this.api = api
    this.relogio = relogio
  }

  /** As que ainda pedem algo vêm primeiro, pela ordem do dia; as encerradas, da mais nova à mais antiga. */
  async listar() {
    const hoje = this.relogio.hoje()
    const [todas, metas] = await Promise.all([
      this.api.ler<SessaoDaApi[]>('/sessoes', {
        de: emInstante(somarDias(hoje, -DIAS_PASSADOS), '00:00'),
        ate: emInstante(somarDias(hoje, DIAS_FUTUROS), '00:00'),
        limite: MAXIMO,
      }),
      this.api.ler<MetaDaApi[]>('/metas', { status: 'EM_ANDAMENTO' }),
    ])
    return this.organizar(todas, metas)
  }

  /** Um pedido por situação: o limite da API vale para cada um, e a conta sai certa. */
  async listarDaCrianca(criancaId: string) {
    const em = (status: SessaoDaApi['status']) =>
      this.api.ler<SessaoDaApi[]>('/sessoes', {
        criancaId,
        status,
        limite: MAXIMO,
      })
    const [agendadas, realizadas, faltas, metas] = await Promise.all([
      em('AGENDADA'),
      em('REALIZADA'),
      em('NAO_COMPARECEU'),
      this.api.ler<MetaDaApi[]>('/metas', {
        criancaId,
        status: 'EM_ANDAMENTO',
      }),
    ])
    const todas = [...agendadas, ...realizadas, ...faltas].sort(
      (a, b) => inicioDe(a) - inicioDe(b),
    )
    return this.organizar(todas, metas)
  }

  async listarProximas() {
    const hoje = this.relogio.hoje()
    const agora = Date.now()
    const agendadas = await this.api.ler<SessaoDaApi[]>('/sessoes', {
      de: emInstante(hoje, '00:00'),
      status: 'AGENDADA',
      limite: 50,
    })
    return agendadas
      .filter((sessao) => fimDe(sessao) > agora)
      .slice(0, NO_PAINEL)
      .map((sessao): ProximaSessao => {
        const { dia, hora } = diaEHora(sessao.inicio)
        const tipo = nomeDoTipo[sessao.tipo]
        return {
          id: sessao.id,
          hora,
          foto: fotoDe(sessao.crianca, this.api),
          nome: sessao.crianca.nome,
          descricao: dia === hoje ? tipo : `${diaCurto(dia)} · ${tipo}`,
          agora: inicioDe(sessao) <= agora,
        }
      })
  }

  agendar({ crianca, data, hora, tipo, online }: NovaSessao) {
    return this.api.alterar<{ id: string }>('POST', '/sessoes', {
      criancaId: crianca.id,
      inicio: emInstante(data, hora),
      duracao: DURACAO_EM_MINUTOS,
      tipo: paraTipo[tipo],
      modalidade: online ? 'ONLINE' : 'PRESENCIAL',
    })
  }

  async reagendar(id: string, data: string, hora: string) {
    await this.api.alterar('PATCH', caminhoDe(id), {
      inicio: emInstante(data, hora),
    })
  }

  async concluir(id: string, { comoFoi, objetivos }: Registro) {
    await this.api.alterar('PUT', `${caminhoDe(id)}/registro`, {
      comoFoi,
      objetivos,
    })
  }

  cancelar(id: string) {
    return this.passarPara(id, 'CANCELADA')
  }

  marcarFalta(id: string) {
    return this.passarPara(id, 'NAO_COMPARECEU')
  }

  restaurar(id: string) {
    return this.passarPara(id, 'AGENDADA')
  }

  private async passarPara(id: string, status: SessaoDaApi['status']) {
    await this.api.alterar('PATCH', `${caminhoDe(id)}/status`, { status })
  }

  private organizar(todas: SessaoDaApi[], metas: MetaDaApi[]) {
    const sessoes = todas
      .filter(({ status }) => status !== 'CANCELADA')
      .map((sessao) => this.traduzir(sessao, metas))
    return [
      ...sessoes.filter((s) => !encerrada(s)),
      ...sessoes.filter(encerrada).reverse(),
    ]
  }

  private traduzir(sessao: SessaoDaApi, metas: MetaDaApi[]): Sessao {
    const { crianca } = sessao
    const hoje = this.relogio.hoje()
    const agora = Date.now()
    const { dia, hora } = diaEHora(sessao.inicio)
    return {
      id: sessao.id,
      criancaId: crianca.id,
      crianca: crianca.nome,
      anos: idadeEm(crianca.dataNascimento, hoje).anos,
      foto: fotoDe(crianca, this.api),
      ...horario(dia, hora, hoje, sessao.duracao),
      prof: autoriaDe(sessao.profissional, this.api),
      tipo: tipoDe[sessao.tipo],
      online: sessao.modalidade === 'ONLINE',
      local: sessao.local ?? undefined,
      status: situacaoDe(sessao, agora),
      objetivos:
        sessao.status === 'REALIZADA'
          ? sessao.objetivos
          : metas
              .filter((meta) => meta.crianca.id === crianca.id)
              .slice(0, OBJETIVOS_SUGERIDOS)
              .map(({ titulo }) => titulo),
      podeEditar: sessao.podeEditar,
      podeRegistrar: sessao.podeEditar && agora >= inicioDe(sessao),
    }
  }
}
