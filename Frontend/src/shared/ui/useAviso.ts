import { createContext, use } from 'react'

export type TomDoAviso = 'certo' | 'falha'

export const AvisoContexto = createContext<
  (mensagem: string, desfazer?: () => void, tom?: TomDoAviso) => void
>(() => {})

export const useAviso = () => use(AvisoContexto)
