import { createContext, use } from 'react'
import type { Perfil } from '~/shared/domain/perfil'

interface Treino {
  feitas: string[]
  /** Abre a ajuda, com a explicação da tela e a lista de lições. */
  abrirAjuda: () => void
  comecar: (licao: string) => void
  /** Abre o painel do perfil com o Capi se apresentando. */
  apresentar: (perfil: Perfil) => void
  /** Uma conta nova recebe o convite de novo, mesmo em um navegador que já fez o treinamento. */
  receberContaNova: (perfil: Perfil) => void
}

export const Contexto = createContext<Treino>({
  feitas: [],
  abrirAjuda: () => {},
  comecar: () => {},
  apresentar: () => {},
  receberContaNova: () => {},
})
export const useTreino = () => use(Contexto)
