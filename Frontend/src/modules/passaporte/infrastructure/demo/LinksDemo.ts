import type { Relogio } from '~/shared/domain/relogio'
import { dataLonga, somarDias } from '~/shared/lib/datas'
import {
  sortearCodigo,
  type Destino,
  type LinkDoPassaporte,
} from '../../domain/passaporte'
import type { RepositorioDeLinks } from '../../domain/RepositorioDePassaporte'
import { linksIniciais } from './dados'

export class LinksDemo implements RepositorioDeLinks {
  private links = linksIniciais
  /** Guardar os encerrados à parte deixa o "Desfazer" devolver o link ao mesmo lugar. */
  private readonly encerrados = new Set<string>()
  private readonly relogio: Relogio

  constructor(relogio: Relogio) {
    this.relogio = relogio
  }

  async listar() {
    return this.links.filter((l) => !this.encerrados.has(l.id))
  }

  async criar(_crianca: string, destino: Destino, dias: number) {
    const codigo = sortearCodigo()
    const link: LinkDoPassaporte = {
      id: codigo,
      codigo,
      final: codigo.slice(-4),
      destino,
      ate: dataLonga(somarDias(this.relogio.hoje(), dias)),
    }
    this.links = [link, ...this.links]
    return link
  }

  async encerrar(_crianca: string, id: string) {
    this.encerrados.add(id)
  }

  async reativar(_crianca: string, id: string) {
    this.encerrados.delete(id)
  }
}
