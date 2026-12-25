import {
  contarRespostas,
  type ModeloDeMissao,
  type Resposta,
} from '../../domain/missao'
import type { RepositorioDeMissoes } from '../../domain/RepositorioDeMissoes'
import {
  missaoInicial,
  missoesAnteriores,
  modelos,
  QUINTA,
  semana,
} from './dados'

export class MissoesDemo implements RepositorioDeMissoes {
  private atual = missaoInicial
  private anteriores = missoesAnteriores

  private readonly autor: string

  constructor(autor: string) {
    this.autor = autor
  }

  async obterAtual() {
    return this.atual
  }

  async listarAnteriores() {
    return this.anteriores
  }

  async listarModelos() {
    return modelos
  }

  async responderHoje(resposta?: Resposta) {
    this.atual = {
      ...this.atual,
      dias: this.atual.dias.map((d, i) =>
        i === this.atual.hoje ? { ...d, resposta } : d,
      ),
    }
  }

  async deixarRecado(recado: string) {
    this.atual = { ...this.atual, recado: recado.trim() || undefined }
  }

  async enviar(modelo: ModeloDeMissao) {
    const { titulo, meta } = this.atual
    const { total, conseguiu } = contarRespostas(this.atual)
    this.anteriores = [
      {
        titulo,
        meta,
        semana: '12 a 15 de maio',
        respondidos: total,
        conseguiu,
      },
      ...this.anteriores,
    ]
    this.atual = {
      id: Date.now(),
      ...modelo,
      autor: this.autor,
      dias: semana(),
      hoje: QUINTA,
    }
    return this.atual
  }
}
