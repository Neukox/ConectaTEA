import { retrato } from '~/shared/lib/retrato'
import type {
  ContaDaFamilia,
  MudancaNaFamilia,
  ServicoDaFamilia,
} from '../../domain/contaDaFamilia'

export class ContaDaFamiliaDemo implements ServicoDaFamilia {
  private conta: ContaDaFamilia = {
    nome: 'Mariana Silva',
    telefone: '(11) 98888-1234',
    endereco: 'São Paulo - SP',
    email: 'mariana.silva@exemplo.com',
    emailConfirmado: true,
    foto: retrato('Mariana Silva'),
  }

  async obter() {
    return this.conta
  }

  async salvar(mudanca: MudancaNaFamilia) {
    this.conta = { ...this.conta, ...mudanca }
  }

  async trocarFoto(foto: File) {
    this.conta = { ...this.conta, foto: URL.createObjectURL(foto) }
  }
}
