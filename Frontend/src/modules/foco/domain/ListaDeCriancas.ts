import type { CriancaEmFoco } from './crianca'

export interface ListaDeCriancas {
  /** Crianças que a pessoa acompanha. */
  listar(): Promise<CriancaEmFoco[]>
}
