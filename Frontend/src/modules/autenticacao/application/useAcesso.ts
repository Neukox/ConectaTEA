import { useComando, useConsulta } from '~/shared/application/consultas'
import { criarPorta, usePorta } from '~/shared/application/portas'
import type { Perfil } from '~/shared/domain/perfil'
import type { ServicoDeAcesso } from '../domain/ServicoDeAcesso'
import type { Credenciais, NovaConta } from '../domain/usuario'

export const portaDeAcesso = criarPorta<ServicoDeAcesso>('ServicoDeAcesso')

const CHAVE = ['acesso']

export function useUsuario(perfil: Perfil) {
  const servico = usePorta(portaDeAcesso)
  return useConsulta([...CHAVE, perfil], () => servico.obterUsuario(perfil))
}

export function useAcesso() {
  const servico = usePorta(portaDeAcesso)
  return {
    entrar: useComando(CHAVE, (credenciais: Credenciais) =>
      servico.entrar(credenciais),
    ),
    criarConta: useComando(CHAVE, (conta: NovaConta) =>
      servico.criarConta(conta),
    ),
    pedirNovaSenha: useComando(CHAVE, (email: string) =>
      servico.pedirNovaSenha(email),
    ),
    sair: useComando<void, void>(CHAVE, () => servico.sair()),
  }
}
