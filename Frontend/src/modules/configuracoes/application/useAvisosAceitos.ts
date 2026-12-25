import {
  useComando,
  useConsulta,
  useOcupado,
} from '~/shared/application/consultas'
import { criarPorta, usePorta } from '~/shared/application/portas'
import type { AvisosAceitos, EscolhaDeAvisos } from '../domain/avisos'

export const portaDaEscolhaDeAvisos =
  criarPorta<EscolhaDeAvisos>('EscolhaDeAvisos')

const CHAVE = ['avisos-aceitos']

export function useAvisosAceitos() {
  const escolha = usePorta(portaDaEscolhaDeAvisos)
  return {
    aceitos: useConsulta(CHAVE, () => escolha.obter()),
    mudar: useComando(CHAVE, (mudanca: Partial<AvisosAceitos>) =>
      escolha.mudar(mudanca),
    ),
    ocupado: useOcupado(CHAVE),
  }
}
