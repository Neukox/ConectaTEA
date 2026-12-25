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
  id: number
  quando: string
  visibilidade: Visibilidade
  titulo: string
  texto: string[]
  temas: Tema[]
}

export interface NovaAnotacao {
  titulo: string
  conteudo: string
  visibilidade: Visibilidade
}

/** Anotação como a família recebe: só existe quando foi compartilhada. */
export interface AnotacaoCompartilhada extends Autoria {
  id: number
  dia: string
  hora: string
  titulo: string
  texto: string[]
  temas: Tema[]
}

/** Linha do painel do profissional. */
export type ResumoDeAnotacao = Pick<
  Anotacao,
  'autor' | 'area' | 'foto' | 'quando' | 'texto'
>

/** O que o Capi lê em voz alta. Mudar este texto pede uma gravação nova. */
export const textoDaAnotacao = (a: AnotacaoCompartilhada) =>
  [`${a.titulo}.`, `De ${a.autor}.`, ...a.texto].join(' ')
