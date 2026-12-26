export type PapelNoCirculo = 'gestor' | 'responsavel' | 'profissional'

/** O que se vê de um convite antes de aceitar: só o necessário para reconhecer a criança. */
export interface Convite {
  codigo: string
  papel: PapelNoCirculo
  crianca: { nome: string; anos: number; foto: string }
  profissional: { nome: string; area: string; registro: string; foto?: string }
}

export interface Aceite {
  codigo: string
  parentesco: string
  /** Declaração exigida de quem vai gerir o círculo. */
  responsavelLegal: boolean
}

/** O convite por código aberto passa antes pelo responsável principal. */
export type ResultadoDoVinculo = 'vinculado' | 'aguardando'

/** Pedido que a própria pessoa fez para entrar no círculo de uma criança. */
export interface PedidoFeito {
  id: string
  /** Só o primeiro nome, até o pedido ser aprovado. */
  crianca: string
  papel: PapelNoCirculo
  situacao: 'aguardando' | 'aprovado' | 'recusado'
  /** Dia do pedido ou, se já houve resposta, o dia dela. */
  dia: string
}

export const PARENTESCOS = [
  'Mãe',
  'Pai',
  'Avó',
  'Avô',
  'Tia',
  'Tio',
  'Responsável legal',
  'Outro',
]

const FORMATO = /^CTEA-[A-Z0-9]{4}-[A-Z0-9]{4}$/

export const codigoValido = (codigo: string) => FORMATO.test(codigo)
export const limparCodigo = (digitado: string) => digitado.toUpperCase().trim()

/** O QR Code leva o endereço do convite; o código sozinho também serve. */
export const codigoNoTexto = (texto: string) =>
  /CTEA-[A-Z0-9]{4}-[A-Z0-9]{4}/.exec(texto.toUpperCase())?.[0]
