import { useComando, useConsulta } from '~/shared/application/consultas'
import { criarPorta, usePorta } from '~/shared/application/portas'
import type { ServicoDeVinculos } from '../domain/ServicoDeVinculos'

export const portaDeVinculos =
  criarPorta<ServicoDeVinculos>('ServicoDeVinculos')

const CHAVE = ['vinculos']

export function useConvite() {
  const servico = usePorta(portaDeVinculos)
  return useConsulta([...CHAVE, 'convite'], () => servico.obterConvite())
}

export function useVincular() {
  const servico = usePorta(portaDeVinculos)
  return useComando(CHAVE, (codigo: string) => servico.vincular(codigo))
}
