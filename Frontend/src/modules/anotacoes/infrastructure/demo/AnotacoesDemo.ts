import {
  pedeMotivo,
  type Anotacao,
  type EdicaoDeAnotacao,
  type NovaAnotacao,
  type VersaoAnterior,
} from '../../domain/anotacao'
import type {
  HistoricoDeAnotacoes,
  RepositorioDeAnotacoes,
  RepositorioDeAnotacoesCompartilhadas,
} from '../../domain/RepositorioDeAnotacoes'
import {
  anotacoesIniciais,
  arquivoInicial,
  leitores,
  ultimasDaEquipe,
} from './daEquipe'
import { anotacoesCompartilhadas, ultimasDaFamilia } from './daFamilia'

export class AnotacoesDemo
  implements RepositorioDeAnotacoes, HistoricoDeAnotacoes
{
  private readonly versoes = new Map<string, VersaoAnterior[]>()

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

  async listarArquivo() {
    const escritas = this.anotacoes.filter((a) => a.podeEditar)
    return [
      ...escritas.map((a) => ({ ...a, crianca: 'Lucas Silva' })),
      ...arquivoInicial,
    ]
  }

  async listarVersoes(id: string) {
    return this.versoes.get(id) ?? []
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
    { titulo, conteudo, visibilidade, motivo }: EdicaoDeAnotacao,
  ) {
    const antes = this.anotacoes.find((a) => a.id === id)
    if (antes && pedeMotivo(antes.visibilidade, visibilidade)) {
      const guardadas = this.versoes.get(id) ?? []
      const versao: VersaoAnterior = {
        numero: guardadas.length + 1,
        titulo: antes.titulo,
        texto: antes.texto.join(' '),
        motivo,
        trocadaEm: 'Agora',
      }
      this.versoes.set(id, [versao, ...guardadas])
    }
    this.anotacoes = this.anotacoes.map((a) =>
      a.id === id
        ? { ...a, titulo, texto: [conteudo], visibilidade, alterada: true }
        : a,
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
