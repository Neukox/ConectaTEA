import type {
  Anotacao,
  EdicaoDeAnotacao,
  NovaAnotacao,
} from '../../domain/anotacao'
import type {
  RepositorioDeAnotacoes,
  RepositorioDeAnotacoesCompartilhadas,
} from '../../domain/RepositorioDeAnotacoes'
import { anotacoesIniciais, leitores, ultimasDaEquipe } from './daEquipe'
import { anotacoesCompartilhadas, ultimasDaFamilia } from './daFamilia'

export class AnotacoesDemo implements RepositorioDeAnotacoes {
  private anotacoes: Anotacao[] = anotacoesIniciais.map((a) => ({
    ...a,
    podeEditar: false,
  }))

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
      podeEditar: true,
    }
    this.anotacoes = [anotacao, ...this.anotacoes]
    return anotacao
  }

  async editar(
    id: string,
    { titulo, conteudo, visibilidade }: EdicaoDeAnotacao,
  ) {
    this.anotacoes = this.anotacoes.map((a) =>
      a.id === id ? { ...a, titulo, texto: [conteudo], visibilidade } : a,
    )
  }

  async apagar(id: string) {
    this.anotacoes = this.anotacoes.filter((a) => a.id !== id)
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
