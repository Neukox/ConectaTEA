import {
  useComando,
  useConsultaSolta,
  useOcupado,
} from '~/shared/application/consultas'
import { criarPorta, usePorta } from '~/shared/application/portas'
import type { AvisosAceitos, EscolhaDeAvisos } from '../domain/avisos'

export const portaDaEscolhaDeAvisos =
  criarPorta<EscolhaDeAvisos>('EscolhaDeAvisos')

const CHAVE = ['avisos-aceitos']

export function useAvisosAceitos() {
  const escolha = usePorta(portaDaEscolhaDeAvisos)
  // Uma falha aqui não pode fechar a tela, que também guarda a senha e os dados da conta.
  const { dado, falha, tentarDeNovo } = useConsultaSolta(
    CHAVE,
    () => escolha.obter(),
    true,
  )
  return {
    aceitos: dado,
    falhou: falha !== null,
    tentarDeNovo,
    mudar: useComando(CHAVE, (mudanca: Partial<AvisosAceitos>) =>
      escolha.mudar(mudanca),
    ),
    ocupado: useOcupado(CHAVE),
  }
}
