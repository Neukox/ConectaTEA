/** Telas que têm um recorte próprio da foto. */
export type TelaComRetrato =
  | 'metas'
  | 'progresso'
  | 'anotacoes'
  | 'compartilhadas'
  | 'painel'
  | 'passaporte'

/** A criança de quem as telas de metas, progresso, missões e anotações estão falando. */
export interface CriancaEmFoco {
  id: string
  nome: string
  anos: number
  foto: string
  /** Nome dentro de uma frase: "o Lucas" e "do Lucas". */
  o: string
  do: string
  /** Ex.: "TEA Nível 1". */
  nivel?: string
  /** Início do acompanhamento, ex.: "jan/2025". */
  desde?: string
  retratos?: Partial<Record<TelaComRetrato, string>>
}

export const retratoNa = (crianca: CriancaEmFoco, tela: TelaComRetrato) =>
  crianca.retratos?.[tela] ?? crianca.foto

/** A escolhida ou, se ela não está mais na lista, a primeira. */
export const escolher = (criancas: CriancaEmFoco[], id: string | null) =>
  criancas.find((crianca) => crianca.id === id) ?? criancas[0]
