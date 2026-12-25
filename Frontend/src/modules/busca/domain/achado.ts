export type TipoDeAchado =
  'crianca' | 'profissional' | 'sessao' | 'anotacao' | 'meta'

/** Algo que combina com o que a pessoa procurou. */
export interface Achado {
  id: string
  tipo: TipoDeAchado
  titulo: string
  detalhe: string
  /** Id da criança de quem se trata, quando existe uma. */
  crianca?: string
}

/** Uma letra só combinaria com quase tudo. */
export const MINIMO_PARA_BUSCAR = 2
/** De cada tipo. Acima disso, vale escrever mais. */
export const MAXIMO_POR_TIPO = 10

/** Na ordem em que os grupos aparecem. */
const TIPOS: TipoDeAchado[] = [
  'crianca',
  'profissional',
  'sessao',
  'anotacao',
  'meta',
]

export const agrupar = (achados: readonly Achado[]) =>
  TIPOS.map((tipo) => ({
    tipo,
    itens: achados.filter((a) => a.tipo === tipo),
  })).filter(({ itens }) => itens.length > 0)
