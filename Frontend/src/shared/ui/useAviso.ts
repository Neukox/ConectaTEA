import { createContext, use } from 'react'

export const AvisoContexto = createContext<
  (mensagem: string, desfazer?: () => void) => void
>(() => {})

export const useAviso = () => use(AvisoContexto)
