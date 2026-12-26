import type { Tema } from '~/shared/domain/tema'
import { diasAte, paraBr } from '~/shared/lib/datas'

export type StatusMeta = 'Em andamento' | 'Pausada' | 'Concluída'

export interface Meta {
  id: string
  titulo: string
  texto: string[]
  area: string
  tema: Tema
  status: StatusMeta
  /** `AAAA-MM-DD`. */
  prazo: string
  /** Percentual concluído, de 0 a 100. */
  valor: number
  /** Quem criou e acompanha a meta. */
  autor?: { nome: string; area: string; foto: string }
  /** Só quem criou a meta pode mudá-la. */
  podeEditar: boolean
  motivoDaPausa?: string
}

/** Um passo na história da meta: um avanço ou uma mudança de situação. */
export interface PassoDaMeta {
  tipo: 'progresso' | 'pausa' | 'retomada' | 'conclusao' | 'reabertura'
  dia: string
  hora: string
  /** Percentual antes e depois, quando o passo é um avanço. */
  de?: number
  ate?: number
  /** O que quem registrou escreveu. */
  nota?: string
}

/** Onde a meta deve chegar. O motivo acompanha uma pausa. */
export type Situacao = Pick<Meta, 'status' | 'valor' | 'motivoDaPausa'>

/** O que a pessoa escreve ao criar ou editar uma meta. */
export interface ConteudoDaMeta {
  titulo: string
  texto: string
  tema: Tema
  prazo: string
}

export interface NovaMeta extends ConteudoDaMeta {
  /** Id da criança. */
  crianca: string
}

export interface Prazo {
  id: string
  titulo: string
  falta: string
  data: string
  tema: Tema
}

export type ContagemDeMetas = Record<StatusMeta, number>

export const areaDoTema: Record<Tema, string> = {
  comunicacao: 'Comunicação e linguagem',
  rotina: 'Autonomia e vida diária',
  social: 'Habilidades sociais',
  atencao: 'Funções executivas',
  regulacao: 'Regulação emocional',
  motora: 'Coordenação motora',
}

const PASSO = 10

/** Soma um passo de progresso. Ao chegar a 100%, a meta fica concluída. */
export function avancar(
  meta: Pick<Meta, 'valor'>,
): Pick<Meta, 'valor' | 'status'> {
  const valor = Math.min(100, meta.valor + PASSO)
  return { valor, status: valor === 100 ? 'Concluída' : 'Em andamento' }
}

export const MOTIVOS_DE_PAUSA = [
  'Férias',
  'Rever a estratégia',
  'Outra meta vem primeiro',
  'Mudança na rotina',
]

export const estaAtrasada = (
  { status, prazo }: Pick<Meta, 'status' | 'prazo'>,
  hoje: string,
) => status !== 'Concluída' && prazo < hoje

function quantoFalta(dias: number) {
  if (dias === 0) return 'Vence hoje'
  const quantos = `${Math.abs(dias)} ${Math.abs(dias) === 1 ? 'dia' : 'dias'}`
  return dias < 0 ? `Atrasada há ${quantos}` : `Prazo em ${quantos}`
}

/** As três metas abertas que vencem primeiro. */
export const proximosPrazos = (metas: readonly Meta[], hoje: string): Prazo[] =>
  metas
    .filter(({ status }) => status !== 'Concluída')
    .sort((a, b) => a.prazo.localeCompare(b.prazo))
    .slice(0, 3)
    .map(({ id, titulo, tema, prazo }) => ({
      id,
      titulo,
      tema,
      falta: quantoFalta(diasAte(prazo, hoje)),
      data: paraBr(prazo),
    }))

export function contarMetas(
  metas: ReadonlyArray<Pick<Meta, 'status'>>,
  base: ContagemDeMetas = { 'Em andamento': 0, Concluída: 0, Pausada: 0 },
): ContagemDeMetas {
  const contagem = { ...base }
  metas.forEach((m) => contagem[m.status]++)
  return contagem
}
