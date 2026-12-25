export type StatusMeta = 'Em andamento' | 'Pausada' | 'Concluída'
export type TemaMeta = 'comunicacao' | 'rotina' | 'social' | 'atencao'

export interface Meta {
  id: number
  titulo: string
  texto: string[]
  area: string
  tema: TemaMeta
  status: StatusMeta
  prazo: string
  /** Percentual concluído, de 0 a 100. */
  valor: number
}

export interface NovaMeta {
  titulo: string
  texto: string
  tema: TemaMeta
  prazo: string
}

export interface Prazo {
  titulo: string
  falta: string
  data: string
  tema: TemaMeta
}

export type ContagemDeMetas = Record<StatusMeta, number>

export const areaDoTema: Record<TemaMeta, string> = {
  comunicacao: 'Comunicação e linguagem',
  rotina: 'Autonomia e vida diária',
  social: 'Habilidades sociais',
  atencao: 'Funções executivas',
}

const PASSO = 10

/** Soma um passo de progresso. Ao chegar a 100%, a meta fica concluída. */
export function avancar(
  meta: Pick<Meta, 'valor'>,
): Pick<Meta, 'valor' | 'status'> {
  const valor = Math.min(100, meta.valor + PASSO)
  return { valor, status: valor === 100 ? 'Concluída' : 'Em andamento' }
}

export const alternarPausa = ({
  status,
}: Pick<Meta, 'status'>): Pick<Meta, 'status'> => ({
  status: status === 'Pausada' ? 'Em andamento' : 'Pausada',
})

export function contarMetas(
  metas: ReadonlyArray<Pick<Meta, 'status'>>,
  base: ContagemDeMetas = { 'Em andamento': 0, Concluída: 0, Pausada: 0 },
): ContagemDeMetas {
  const contagem = { ...base }
  metas.forEach((m) => contagem[m.status]++)
  return contagem
}
