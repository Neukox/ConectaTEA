import type { Perfil } from '~/shared/domain/perfil'
import type { Credenciais, NovaConta, Usuario } from './usuario'

export interface ServicoDeAcesso {
  /** Devolve o perfil da conta, que decide o painel aberto em seguida. */
  entrar(credenciais: Credenciais): Promise<Perfil>
  criarConta(conta: NovaConta): Promise<Perfil>
  pedirNovaSenha(email: string): Promise<void>
  sair(): Promise<void>
  obterUsuario(perfil: Perfil): Promise<Usuario>
}
