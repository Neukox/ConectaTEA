import {
  useComando,
  useConsulta,
  useEsquecerConsultas,
  useOcupado,
} from '~/shared/application/consultas'
import { criarPorta, usePorta } from '~/shared/application/portas'
import type { Perfil } from '~/shared/domain/perfil'
import type { ServicoDeAcesso } from '../domain/ServicoDeAcesso'
import type { Credenciais, NovaConta } from '../domain/usuario'

export const portaDeAcesso = criarPorta<ServicoDeAcesso>('ServicoDeAcesso')

const CHAVE = ['acesso']

/** Quem está usando a área, ou nulo quando ninguém entrou. */
export function useSessao(area: Perfil) {
  const servico = usePorta(portaDeAcesso)
  return useConsulta([...CHAVE, area], () => servico.obterUsuario(area))
}

/** Para as telas logadas, que só abrem depois que a sessão foi conferida. */
export function useUsuario(area: Perfil) {
  const usuario = useSessao(area)
  if (!usuario)
    throw new Error('useUsuario precisa estar dentro de uma área logada.')
  return usuario
}

/** Entrada e saída da conta. */
export function useAcesso() {
  const servico = usePorta(portaDeAcesso)
  const esquecer = useEsquecerConsultas()
  const entrar = useComando(CHAVE, (credenciais: Credenciais) =>
    servico.entrar(credenciais),
  )
  const criarConta = useComando(CHAVE, (conta: NovaConta) =>
    servico.criarConta(conta),
  )
  /** Os dados de quem usava antes saem da memória antes de o painel abrir. */
  const comContaNova = (aoEntrar: (perfil: Perfil) => void) => {
    return (perfil: Perfil) => {
      esquecer()
      aoEntrar(perfil)
    }
  }
  return {
    ocupado: useOcupado(CHAVE),
    entrar: (credenciais: Credenciais, aoEntrar: (perfil: Perfil) => void) =>
      entrar(credenciais, comContaNova(aoEntrar)),
    criarConta: (conta: NovaConta, aoEntrar: (perfil: Perfil) => void) =>
      criarConta(conta, comContaNova(aoEntrar)),
    sair: useComando<void, void>(CHAVE, () => servico.sair()),
  }
}

export function useTrocarSenha() {
  const servico = usePorta(portaDeAcesso)
  return useComando(CHAVE, ({ atual, nova }: { atual: string; nova: string }) =>
    servico.trocarSenha(atual, nova),
  )
}

export function useEncerrarConta() {
  const servico = usePorta(portaDeAcesso)
  return {
    encerrar: useComando<void, void>(CHAVE, () => servico.encerrarConta()),
    ocupado: useOcupado(CHAVE),
  }
}

/** O que depende de um link enviado por e-mail. */
export function useLinksPorEmail() {
  const servico = usePorta(portaDeAcesso)
  return {
    ocupado: useOcupado(CHAVE),
    enviaEmails: servico.enviaEmails,
    pedirNovaSenha: useComando(CHAVE, (email: string) =>
      servico.pedirNovaSenha(email),
    ),
    definirNovaSenha: useComando(
      CHAVE,
      ({ token, senha }: { token: string; senha: string }) =>
        servico.definirNovaSenha(token, senha),
    ),
    pedirConfirmacaoDeEmail: useComando(CHAVE, (email: string) =>
      servico.pedirConfirmacaoDeEmail(email),
    ),
    confirmarEmail: useComando(CHAVE, (token: string) =>
      servico.confirmarEmail(token),
    ),
  }
}
