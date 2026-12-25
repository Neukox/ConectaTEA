import type { Perfil } from '~/shared/domain/perfil'
import type { PapelNoCirculo } from './convite'

export interface Membro {
  id: string
  nome: string
  papel: PapelNoCirculo
  /** Profissão ou parentesco. */
  detalhe: string
  foto: string
  podeRemover: boolean
  podeReceberGestao: boolean
}

export interface ConviteEnviado {
  id: string
  papel: PapelNoCirculo
  /** Vazio no convite por código aberto. */
  email: string
  /** Último dia do convite, em `DD/MM/AAAA`. */
  ate: string
}

export interface PedidoDeEntrada {
  id: string
  nome: string
  papel: PapelNoCirculo
  detalhe: string
  foto: string
}

/** Pessoas que acompanham uma criança. O responsável principal decide quem entra. */
export interface Circulo {
  souGestor: boolean
  podeSair: boolean
  membros: Membro[]
  convites: ConviteEnviado[]
  pedidos: PedidoDeEntrada[]
}

export interface NovoConvite {
  papel: PapelNoCirculo
  email: string
}

/** Cada e-mail só pode ter um convite sem resposta por criança. */
export const convitePara = (convites: ConviteEnviado[], email: string) =>
  convites.find((c) => c.email.toLowerCase() === email.trim().toLowerCase())

export interface ConviteCriado {
  /** Mostrado uma única vez. */
  codigo: string
  ate: string
}

/** Quem a pessoa pode convidar. Enquanto não há gestor, a equipe só convida o primeiro. */
export function papeisParaConvidar(
  { souGestor, membros }: Circulo,
  perfil: Perfil,
): PapelNoCirculo[] {
  if (souGestor) return ['responsavel', 'profissional']
  if (perfil === 'responsavel') return []
  return membros.some(({ papel }) => papel === 'gestor')
    ? ['responsavel', 'profissional']
    : ['gestor']
}
