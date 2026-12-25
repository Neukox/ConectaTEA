import camila from '~/assets/avatar/camila.webp'
import type { Conta, MudancaNaConta } from '../../domain/conta'
import type { ServicoDaConta } from '../../domain/ServicoDaConta'

export class ContaDemo implements ServicoDaConta {
  readonly demonstracao = true
  private conta: Conta = {
    nome: 'Dra. Camila Rocha',
    profissao: 'Psicóloga',
    registro: 'CRP 06/123456',
    telefone: '(11) 98765-4321',
    email: 'camila.rocha@conectatea.com.br',
    foto: camila,
    criancas: 8,
    sessoesRealizadas: 124,
    desde: '20 de fevereiro de 2024',
  }

  async obter() {
    return this.conta
  }

  async salvar(mudanca: MudancaNaConta) {
    this.conta = { ...this.conta, ...mudanca }
  }

  async trocarFoto(foto: File) {
    this.conta = { ...this.conta, foto: URL.createObjectURL(foto) }
  }
}
