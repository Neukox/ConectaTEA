export const STATUS_DA_CRIANCA = [
  'Em acompanhamento',
  'Em avaliação',
  'Pausado',
  'Encerrado',
] as const
export type StatusCrianca = (typeof STATUS_DA_CRIANCA)[number]

export interface ProximaSessao {
  /** `AAAA-MM-DD`. */
  dia: string
  hora: string
  titulo: string
}

export interface Crianca {
  id: string
  nome: string
  anos: number
  /** Idade por extenso, com os meses quando são conhecidos. */
  idade: string
  status: StatusCrianca
  tom: 'azul' | 'teal' | 'ambar' | 'roxo'
  areas: string[]
  /** Metas ativas e total de metas. */
  ativas: number
  total: number
  proxima: ProximaSessao | null
  foto: string
}

/** Vinte anos atrás: pega um erro de digitação no ano. */
export const nascimentoMaisAntigo = (hoje: string) =>
  `${Number(hoje.slice(0, 4)) - 20}-01-01`

export interface NovaCrianca {
  nome: string
  /** `AAAA-MM-DD`. */
  nascimento: string
  area: string
}

export const AREAS_DE_APOIO = [
  'Comunicação e linguagem',
  'Interação social',
  'Regulação emocional',
  'Autonomia',
]

/** Criança como a família vê na própria lista. */
export interface CriancaDaFamilia {
  id: string
  nome: string
  anos: number
  foto: string
  status: StatusCrianca
  acompanhamento: string
  resumo: string[]
  /** Dia da última novidade, ou nulo quando ainda não houve nenhuma. */
  atualizacao: string | null
  nota: string[]
  profissionais: Array<[nome: string, area: string]>
}

const contar = (quantos: number, um: string, varios: string) =>
  `${quantos} ${quantos === 1 ? um : varios}`

export const anosPorExtenso = (anos: number) => contar(anos, 'ano', 'anos')

/** `6 anos, 4 meses`; antes do primeiro aniversário, só os meses. */
export function idadePorExtenso({
  anos,
  meses,
}: {
  anos: number
  meses: number
}) {
  const emMeses = contar(meses, 'mês', 'meses')
  if (anos === 0) return emMeses
  return meses ? `${anosPorExtenso(anos)}, ${emMeses}` : anosPorExtenso(anos)
}

const artigos: Record<string, string> = { Masculino: 'o', Feminino: 'a' }

/** Primeiro nome dentro de uma frase: "do Lucas" e "o Lucas", ou sem artigo quando não se sabe. */
export function chamar({ nome, genero }: { nome: string; genero: string }) {
  const primeiro = nome.trim().split(/\s+/)[0] ?? ''
  const artigo = artigos[genero]
  return {
    o: artigo ? `${artigo} ${primeiro}` : primeiro,
    do: `d${artigo ?? 'e'} ${primeiro}`,
  }
}
