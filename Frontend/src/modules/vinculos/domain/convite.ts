/** Convite que o profissional envia para a família acompanhar a criança. */
export interface Convite {
  codigo: string
  crianca: { nome: string; anos: number; foto: string }
  profissional: { nome: string; area: string; registro: string }
}

const FORMATO = /^CTEA-[A-Z0-9]{4}-[A-Z0-9]{4}$/

export const codigoValido = (codigo: string) => FORMATO.test(codigo)
export const limparCodigo = (digitado: string) => digitado.toUpperCase().trim()
