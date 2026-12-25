import { createContext, use } from 'react'
import type { Perfil } from '../domain/perfil'

/**
 * Visita de quem ainda não tem conta: as telas de verdade, com pessoas e números fictícios. Roda
 * separada do app, sem API e sem encostar na sessão de quem já entrou neste navegador.
 */
export interface Simulacao {
  ativa: boolean
  abrir: (perfil: Perfil) => void
  /** Volta para o app de verdade, no endereço pedido. */
  sair: (destino: string) => void
}

export const ContextoDaSimulacao = createContext<Simulacao>({
  ativa: false,
  abrir: () => {},
  sair: () => {},
})
export const useSimulacao = () => use(ContextoDaSimulacao)
