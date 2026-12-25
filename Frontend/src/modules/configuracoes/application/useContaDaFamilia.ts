import { useComando, useConsulta } from '~/shared/application/consultas'
import { criarPorta, usePorta } from '~/shared/application/portas'
import type {
  MudancaNaFamilia,
  ServicoDaFamilia,
} from '../domain/contaDaFamilia'

export const portaDaContaDaFamilia =
  criarPorta<ServicoDaFamilia>('ServicoDaFamilia')

/** A mesma família de quem está na sessão: o nome e a foto do topo mudam junto. */
const CHAVE = ['acesso']

export function useContaDaFamilia() {
  const servico = usePorta(portaDaContaDaFamilia)
  return {
    conta: useConsulta([...CHAVE, 'conta-da-familia'], () => servico.obter()),
    salvar: useComando(CHAVE, (mudanca: MudancaNaFamilia) =>
      servico.salvar(mudanca),
    ),
    trocarFoto: useComando(CHAVE, (foto: File) => servico.trocarFoto(foto)),
  }
}
