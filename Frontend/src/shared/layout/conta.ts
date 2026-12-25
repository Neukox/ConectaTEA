import { createContext, use } from 'react'

/** O que a estrutura das áreas logadas mostra e faz pela conta. Quem fornece é `app/AreaLogada`. */
export interface Conta {
  usuario: { nome: string; papel: string; foto?: string }
  /** Notificações ainda não lidas. */
  novas: number
  abrirAjuda: () => void
  sair: () => void
}

const Contexto = createContext<Conta | null>(null)

export const ProvedorDeConta = Contexto

export function useConta() {
  const conta = use(Contexto)
  if (!conta)
    throw new Error('useConta precisa estar dentro de uma área logada.')
  return conta
}
