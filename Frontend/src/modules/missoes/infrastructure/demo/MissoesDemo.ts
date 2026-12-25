import {
  contarRespostas,
  type NovaMissao,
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

  async responderHoje(_missao: string, resposta?: Resposta) {
    this.atual = {
      ...this.atual,
      dias: this.atual.dias.map((d, i) =>
        i === this.atual.hoje ? { ...d, resposta } : d,
      ),
    }
  }

  async deixarRecado(_missao: string, recado: string) {
    this.atual = { ...this.atual, recado: recado.trim() || undefined }
  }

  async enviar({ meta, ...atividade }: NovaMissao) {
    const { id, titulo, meta: metaAnterior } = this.atual
    const { total, conseguiu } = contarRespostas(this.atual)
    this.anteriores = [
      {
        id,
        titulo,
        meta: metaAnterior,
        semana: '12 a 15 de maio',
        respondidos: total,
        conseguiu,
      },
      ...this.anteriores,
    ]
    this.atual = {
      ...atividade,
      id: String(Date.now()),
      meta: meta.titulo,
      tema: meta.tema,
      autor: this.autor,
      autorFoto: this.atual.autorFoto,
      quemEscreveu: this.atual.quemEscreveu,
      dias: semana(),
      hoje: QUINTA,
    }
    return this.atual
  }
}
