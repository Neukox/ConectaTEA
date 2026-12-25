import camila from '~/assets/avatar/camila-topo.webp'
import type { Perfil } from '~/shared/domain/perfil'
import type { ServicoDeAcesso } from '../../domain/ServicoDeAcesso'
import type { NovaConta, Usuario } from '../../domain/usuario'

const usuarios: Record<Perfil, Usuario> = {
  profissional: { nome: 'Dra. Camila Rocha', papel: 'Psicóloga', foto: camila },
  responsavel: { nome: 'Mariana Silva', papel: 'Responsável' },
}

/** Aceita qualquer credencial e abre o painel do último perfil escolhido. Nada é gravado. */
export class AcessoDemo implements ServicoDeAcesso {
  private perfil: Perfil = 'profissional'

  async entrar() {
    return this.perfil
  }

  async criarConta({ perfil }: NovaConta) {
    this.perfil = perfil
    return perfil
  }

  async pedirNovaSenha() {}

  async sair() {}

  async obterUsuario(perfil: Perfil) {
    return usuarios[perfil]
  }
}
