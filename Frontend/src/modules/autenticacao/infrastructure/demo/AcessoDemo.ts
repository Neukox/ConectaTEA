import camila from '~/assets/avatar/camila-topo.webp'
import type { Perfil } from '~/shared/domain/perfil'
import type { ServicoDeAcesso } from '../../domain/ServicoDeAcesso'
import type { NovaConta, Usuario } from '../../domain/usuario'

const usuarios: Record<Perfil, Usuario> = {
  profissional: {
    nome: 'Dra. Camila Rocha',
    email: 'camila.rocha@exemplo.com',
    perfil: 'profissional',
    papel: 'Psicóloga',
    foto: camila,
  },
  responsavel: {
    nome: 'Mariana Silva',
    email: 'mariana.silva@exemplo.com',
    perfil: 'responsavel',
    papel: 'Responsável',
  },
}

/** Aceita qualquer credencial e abre o painel do último perfil escolhido. Nada é gravado. */
export class AcessoDemo implements ServicoDeAcesso {
  readonly enviaEmails = false
  private perfil: Perfil = 'profissional'

  async entrar() {
    return this.perfil
  }

  async criarConta({ perfil }: NovaConta) {
    this.perfil = perfil
    return perfil
  }

  async trocarSenha() {}

  async encerrarConta() {}

  async pedirNovaSenha() {}

  async definirNovaSenha() {}

  async pedirConfirmacaoDeEmail() {}

  async confirmarEmail() {}

  async sair() {}

  async obterUsuario(area: Perfil) {
    return usuarios[area]
  }
}
