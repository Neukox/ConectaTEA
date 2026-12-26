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
  /** Só quem escreveu muda a anotação. */
  podeEditar: boolean
  /** O texto mudou depois de escrito; na compartilhada, a versão antiga fica guardada. */
  alterada?: boolean
}

/** O texto de antes de uma correção, com o motivo que quem escreveu informou. */
export interface VersaoAnterior {
  numero: number
  titulo: string
  texto: string
  motivo?: string
  /** Quando a correção entrou no lugar deste texto. */
  trocadaEm: string
}

/** Cópia do que a própria pessoa escreveu, mesmo de crianças que ela não acompanha mais. */
export type AnotacaoArquivada = Pick<
  Anotacao,
  'id' | 'quando' | 'visibilidade' | 'titulo' | 'texto' | 'temas'
> & {
  /** Nome da criança quando a anotação foi escrita. */
  crianca: string
}

/** Uma palavra solta não ajuda quem lê depois. */
export const MINIMO_DE_LETRAS = 10

export const MAXIMO_DE_LETRAS = 2000

/** O que a pessoa escreve ao criar ou editar uma anotação. */
export interface ConteudoDaAnotacao {
  titulo: string
  conteudo: string
  visibilidade: Visibilidade
}

/** Quem já leu precisa saber por que o texto mudou. */
export interface EdicaoDeAnotacao extends ConteudoDaAnotacao {
  /** Só quando a anotação já era compartilhada e continua assim. */
  motivo?: string
}

/** Só o texto que continua à vista de quem já leu precisa de explicação. */
export const pedeMotivo = (antes: Visibilidade, depois: Visibilidade) =>
  antes === 'Compartilhada' && depois === 'Compartilhada'

export interface NovaAnotacao extends ConteudoDaAnotacao {
  /** Id da criança. */
  crianca: string
  /** Sessão em que a anotação foi feita. */
  sessao?: string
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
  alterada?: boolean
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
