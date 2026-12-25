import type { Relogio } from '~/shared/domain/relogio'
import { emData, somarDias } from '~/shared/lib/datas'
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
    return this.links.filter((l) => !this.encerrados.has(l.codigo))
  }

  async criar(destino: Destino, dias: number) {
    const link: LinkDoPassaporte = {
      codigo: sortearCodigo(),
      destino,
      ate: emData(somarDias(this.relogio.hoje(), dias)).toLocaleDateString(
        'pt-BR',
        {
          day: 'numeric',
          month: 'long',
          year: 'numeric',
        },
      ),
    }
    this.links = [link, ...this.links]
    return link
  }

  async encerrar(codigo: string) {
    this.encerrados.add(codigo)
  }

  async reativar(codigo: string) {
    this.encerrados.delete(codigo)
  }
}
