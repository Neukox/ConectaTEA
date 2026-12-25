export type Visibilidade = 'Privada' | 'Compartilhada'

export interface Tema {
  nome: string
  tom: 'azul' | 'teal' | 'roxo'
}

interface Autoria {
  autor: string
  area: string
  foto: string
}

export interface Anotacao extends Autoria {
  id: string
  quando: string
  visibilidade: Visibilidade
  titulo: string
  texto: string[]
  temas: Tema[]
}

/** Uma palavra solta não ajuda quem lê depois. */
export const MINIMO_DE_LETRAS = 10

export interface NovaAnotacao {
  /** Id da criança. */
  crianca: string
  /** Sessão em que a anotação foi feita. */
  sessao?: string
  titulo: string
  conteudo: string
  visibilidade: Visibilidade
}

/** Anotação como a família recebe: só existe quando foi compartilhada. */
export interface AnotacaoCompartilhada extends Autoria {
  id: string
  dia: string
  hora: string
  /** `AAAA-MM`, para o filtro de período. */
  mes: string
  titulo: string
  texto: string[]
  temas: Tema[]
}

/** Linha do painel do profissional. */
export type ResumoDeAnotacao = Pick<
  Anotacao,
  'id' | 'autor' | 'area' | 'foto' | 'quando' | 'texto'
>

export interface Leitor {
  nome: string
  foto: string
}

/** O que o Capi lê em voz alta. Mudar este texto pede uma gravação nova. */
export const textoDaAnotacao = (a: AnotacaoCompartilhada) =>
  [`${a.titulo}.`, `De ${a.autor}.`, ...a.texto].join(' ')
