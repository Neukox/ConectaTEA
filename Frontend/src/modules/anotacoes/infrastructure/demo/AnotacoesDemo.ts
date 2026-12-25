import type { Anotacao, NovaAnotacao } from '../../domain/anotacao'
import type {
  RepositorioDeAnotacoes,
  RepositorioDeAnotacoesCompartilhadas,
} from '../../domain/RepositorioDeAnotacoes'
import { anotacoesIniciais, leitores, ultimasDaEquipe } from './daEquipe'
import { anotacoesCompartilhadas, ultimasDaFamilia } from './daFamilia'

export class AnotacoesDemo implements RepositorioDeAnotacoes {
  private anotacoes = anotacoesIniciais

  private readonly autoria: Pick<Anotacao, 'autor' | 'area' | 'foto'>

  constructor(profissional: { nome: string; area: string; foto: string }) {
    const { nome, area, foto } = profissional
    this.autoria = { autor: nome, area, foto }
  }

  async listar() {
    return this.anotacoes
  }

  async listarUltimasDaEquipe() {
    return ultimasDaEquipe
  }

  async listarLeitores() {
    return leitores
  }

  async criar({ titulo, conteudo, visibilidade }: NovaAnotacao) {
    const anotacao: Anotacao = {
      id: String(Date.now()),
      ...this.autoria,
      quando: 'Agora',
      visibilidade,
      titulo,
      texto: [conteudo],
      temas: [],
    }
    this.anotacoes = [anotacao, ...this.anotacoes]
    return anotacao
  }
}

export class AnotacoesCompartilhadasDemo implements RepositorioDeAnotacoesCompartilhadas {
  async listarCompartilhadas() {
    return anotacoesCompartilhadas
  }

  async listarUltimasCompartilhadas() {
    return ultimasDaFamilia
  }
}
