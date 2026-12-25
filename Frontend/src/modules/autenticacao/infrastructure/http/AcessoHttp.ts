import { semSessao } from '~/shared/application/FalhaDoServidor'
import type { Perfil } from '~/shared/domain/perfil'
import type { ClienteHttp } from '~/shared/infrastructure/ClienteHttp'
import type { ServicoDeAcesso } from '../../domain/ServicoDeAcesso'
import type { Credenciais, NovaConta, Usuario } from '../../domain/usuario'

type PerfilDaApi = 'PROFISSIONAL' | 'RESPONSAVEL'

interface ContaDaApi {
  nome: string
  email: string
  perfil: PerfilDaApi
  profissao: string | null
  fotoUrl: string | null
}

const perfilDaApi: Record<Perfil, PerfilDaApi> = {
  profissional: 'PROFISSIONAL',
  responsavel: 'RESPONSAVEL',
}
const perfilDaConta: Record<PerfilDaApi, Perfil> = {
  PROFISSIONAL: 'profissional',
  RESPONSAVEL: 'responsavel',
}
const papelSemProfissao: Record<Perfil, string> = {
  profissional: 'Profissional',
  responsavel: 'Responsável',
}

const paraUsuario = (
  { nome, email, perfil, profissao, fotoUrl }: ContaDaApi,
  enderecoDe: (caminho: string) => string,
): Usuario => {
  const area = perfilDaConta[perfil]
  return {
    nome,
    email,
    perfil: area,
    papel: profissao ?? papelSemProfissao[area],
    foto: fotoUrl ? enderecoDe(fotoUrl) : undefined,
  }
}

/** Contas da API do ConectaTEA. */
export class AcessoHttp implements ServicoDeAcesso {
  readonly enviaEmails = true
  private readonly api: ClienteHttp

  constructor(api: ClienteHttp) {
    this.api = api
  }

  async entrar(credenciais: Credenciais) {
    const conta = await this.api.alterar<ContaDaApi>(
      'POST',
      '/auth/login',
      credenciais,
    )
    return perfilDaConta[conta.perfil]
  }

  /** O cadastro da API não abre a sessão, por isso a entrada vem em seguida. */
  async criarConta({ nome, email, senha, perfil }: NovaConta) {
    await this.api.alterar('POST', '/auth/register', {
      nome,
      email,
      senha,
      perfil: perfilDaApi[perfil],
    })
    return this.entrar({ email, senha })
  }

  async sair() {
    try {
      await this.api.alterar('POST', '/auth/logout')
    } catch (erro) {
      // Sessão que já terminou: a pessoa já está fora.
      if (!semSessao(erro)) throw erro
    }
  }

  async obterUsuario() {
    try {
      const conta = await this.api.ler<ContaDaApi>('/auth/me')
      return paraUsuario(conta, (caminho) => this.api.enderecoDe(caminho))
    } catch (erro) {
      if (semSessao(erro)) return null
      throw erro
    }
  }

  async trocarSenha(senhaAtual: string, novaSenha: string) {
    await this.api.alterar('PUT', '/auth/password', { senhaAtual, novaSenha })
  }

  async encerrarConta() {
    await this.api.alterar('DELETE', '/users/me')
  }

  async pedirNovaSenha(email: string) {
    await this.api.alterar('POST', '/auth/password/forgot', { email })
  }

  definirNovaSenha(token: string, senha: string) {
    return this.api.alterar('POST', '/auth/password/reset', { token, senha })
  }

  async pedirConfirmacaoDeEmail(email: string) {
    await this.api.alterar('POST', '/auth/email-verification/request', {
      email,
    })
  }

  confirmarEmail(token: string) {
    return this.api.alterar('POST', '/auth/email-verification/confirm', {
      token,
    })
  }
}
