import { useConsultaSolta } from '~/shared/application/consultas'
import { criarPorta, usePorta } from '~/shared/application/portas'
import type { Perfil } from '~/shared/domain/perfil'
import { MINIMO_PARA_BUSCAR } from '../domain/achado'
import type { ServicoDeBusca } from '../domain/ServicoDeBusca'

export const portaDaBusca = criarPorta<ServicoDeBusca>('ServicoDeBusca')

export function useBusca(texto: string, perfil: Perfil) {
  const servico = usePorta(portaDaBusca)
  return useConsultaSolta(
    ['busca', perfil, texto],
    () => servico.buscar(texto, perfil),
    texto.length >= MINIMO_PARA_BUSCAR,
  )
}
