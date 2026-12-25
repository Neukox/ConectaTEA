import { useLocation } from 'react-router'
import { painelDe, rotas } from '~/shared/config/rotas'
import type { Perfil } from '~/shared/domain/perfil'

interface Chegada {
  /** Endereço que a pessoa pediu antes de entrar na conta. */
  voltarPara?: string
}

/** Para onde ir depois de entrar: o endereço pedido, se for do perfil dela, ou o painel. */
export function useDestino() {
  const chegada = useLocation().state as Chegada | null
  const pedido = chegada?.voltarPara
  return {
    /** Repassado entre o login e o cadastro para não perder o endereço. */
    chegada,
    destinoDe(perfil: Perfil) {
      const permitido = [painelDe[perfil], rotas.convite].some((inicio) =>
        pedido?.startsWith(inicio),
      )
      return permitido ? pedido! : painelDe[perfil]
    },
  }
}
