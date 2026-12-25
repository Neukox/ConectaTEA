import type { Perfil } from '~/shared/domain/perfil'
import type { Credenciais, NovaConta, Usuario } from './usuario'

export interface ServicoDeAcesso {
  /** Falso na demonstração, para a tela não prometer um e-mail que não chega. */
  readonly enviaEmails: boolean
  /** Devolve o perfil da conta, que decide o painel aberto em seguida. */
  entrar(credenciais: Credenciais): Promise<Perfil>
  /** Cria a conta e já entra nela. */
  criarConta(conta: NovaConta): Promise<Perfil>
  sair(): Promise<void>
  /**
   * Quem está usando a área pedida, ou nulo quando ninguém entrou. O perfil pode ser diferente da
   * área, se a conta for do outro perfil.
   */
  obterUsuario(area: Perfil): Promise<Usuario | null>
  /** Para quem está na conta e sabe a senha atual. */
  trocarSenha(atual: string, nova: string): Promise<void>
  /** Tira a pessoa de todos os círculos e fecha a conta para novas entradas. */
  encerrarConta(): Promise<void>
  pedirNovaSenha(email: string): Promise<void>
  /** O token vem no link do e-mail e vale uma vez. */
  definirNovaSenha(token: string, senha: string): Promise<void>
  pedirConfirmacaoDeEmail(email: string): Promise<void>
  confirmarEmail(token: string): Promise<void>
}
