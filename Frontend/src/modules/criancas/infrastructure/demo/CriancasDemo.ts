import { retrato } from '~/shared/lib/retrato'
import {
  anosPorExtenso,
  type Crianca,
  type NovaCrianca,
} from '../../domain/crianca'
import type {
  RepositorioDeCriancas,
  RepositorioDeCriancasDaFamilia,
} from '../../domain/RepositorioDeCriancas'
import { criancasIniciais } from './criancas'
import { criancasDaFamilia } from './daFamilia'
import { fichaDaEquipe, fichaDaFamilia } from './fichas'

export class CriancasDemo implements RepositorioDeCriancas {
  private criancas = criancasIniciais

  async listar() {
    return this.criancas
  }

  async cadastrar({ nome, anos, area }: NovaCrianca) {
    const crianca: Crianca = {
      nome,
      anos,
      idade: anosPorExtenso(anos),
      status: 'Em avaliação',
      tom: 'ambar',
      areas: [area],
      ativas: 0,
      total: 0,
      data: 'Sem data marcada',
      hora: '',
      sessao: 'Nenhuma sessão agendada',
      foto: retrato(nome),
    }
    this.criancas = [crianca, ...this.criancas]
    return crianca
  }

  /** A demonstração tem uma ficha completa, a do Lucas. */
  async obterFicha() {
    return fichaDaEquipe
  }
}

export class CriancasDaFamiliaDemo implements RepositorioDeCriancasDaFamilia {
  async listar() {
    return criancasDaFamilia
  }

  async obterFicha() {
    return fichaDaFamilia
  }
}
