import {
  useComando,
  useConsulta,
  useOcupado,
} from '~/shared/application/consultas'
import { criarPorta, usePorta } from '~/shared/application/portas'
import type { Arquivo } from '../domain/Arquivo'

export const portaDoArquivo = criarPorta<Arquivo>('Arquivo')

const CRIANCAS = ['criancas']

export function useCriancasArquivadas() {
  const arquivo = usePorta(portaDoArquivo)
  return useConsulta([...CRIANCAS, 'arquivadas'], () => arquivo.listar())
}

export function useArquivar(crianca: string) {
  const arquivo = usePorta(portaDoArquivo)
  return {
    arquivar: useComando(CRIANCAS, (motivo: string) =>
      arquivo.arquivar(crianca, motivo),
    ),
    reativar: useComando(CRIANCAS, (motivo: string) =>
      arquivo.reativar(crianca, motivo),
    ),
    ocupado: useOcupado(CRIANCAS),
  }
}
