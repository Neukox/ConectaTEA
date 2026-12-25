import { useConsulta } from '~/shared/application/consultas'
import { criarPorta, usePorta } from '~/shared/application/portas'
import type { ServicoDoPainel } from '../domain/ServicoDoPainel'

export const portaDoPainel = criarPorta<ServicoDoPainel>('ServicoDoPainel')

const CHAVE = ['painel']

export function useResumoDaEquipe() {
  const servico = usePorta(portaDoPainel)
  return useConsulta([...CHAVE, 'equipe'], () => servico.obterResumoDaEquipe())
}

export function useResumoDaFamilia(crianca: string) {
  const servico = usePorta(portaDoPainel)
  return useConsulta([...CHAVE, 'familia', crianca], () =>
    servico.obterResumoDaFamilia(crianca),
  )
}
