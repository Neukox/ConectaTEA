import { createContext, use } from 'react'
import type { Relogio } from '../domain/relogio'

/**
 * Uma porta é o contrato que um módulo pede ao mundo de fora. Os módulos conhecem só a porta; quem
 * decide o adaptador (demonstração ou API) é a composição em `app/composicao`.
 */
export interface Porta<T> {
  readonly nome: string
  /** Existe só para o compilador ligar a porta ao tipo do adaptador. */
  readonly contrato?: T
}

export type Ligacao = readonly [porta: Porta<unknown>, adaptador: unknown]

export const criarPorta = <T>(nome: string): Porta<T> => ({ nome })
export const ligar = <T>(porta: Porta<T>, adaptador: T): Ligacao => [
  porta,
  adaptador,
]

export const Contexto = createContext<ReadonlyMap<Porta<unknown>, unknown>>(
  new Map(),
)

export function usePorta<T>(porta: Porta<T>): T {
  const mapa = use(Contexto)
  if (!mapa.has(porta))
    throw new Error(`Nenhum adaptador ligado à porta "${porta.nome}".`)
  return mapa.get(porta) as T
}

export const portaDoRelogio = criarPorta<Relogio>('Relogio')
