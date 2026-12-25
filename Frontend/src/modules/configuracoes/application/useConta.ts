import { useComando, useConsulta } from '~/shared/application/consultas'
import { criarPorta, usePorta } from '~/shared/application/portas'
import type { MudancaNaConta } from '../domain/conta'
import type { ServicoDaConta } from '../domain/ServicoDaConta'

export const portaDaConta = criarPorta<ServicoDaConta>('ServicoDaConta')

/** A mesma família de quem está na sessão: o nome e a foto do topo mudam junto. */
const CHAVE = ['acesso']

/** Para os ajustes que ainda não existem e só podem ser experimentados. */
export const useDemonstracao = () => usePorta(portaDaConta).demonstracao

export function useConta() {
  const servico = usePorta(portaDaConta)
  return {
    conta: useConsulta([...CHAVE, 'conta'], () => servico.obter()),
    salvar: useComando(CHAVE, (mudanca: MudancaNaConta) =>
      servico.salvar(mudanca),
    ),
    trocarFoto: useComando(CHAVE, (foto: File) => servico.trocarFoto(foto)),
  }
}
