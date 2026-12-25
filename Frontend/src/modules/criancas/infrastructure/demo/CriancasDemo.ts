import type { Relogio } from '~/shared/domain/relogio'
import { idadeEm } from '~/shared/lib/datas'
import { retrato } from '~/shared/lib/retrato'
import {
  descrever,
  type Cadastro,
  type EditorDeCadastro,
  type MudancaNoCadastro,
} from '../../domain/cadastro'
import {
  idadePorExtenso,
  type Crianca,
  type NovaCrianca,
  type StatusCrianca,
} from '../../domain/crianca'
import type {
  RepositorioDeCriancas,
  RepositorioDeCriancasDaFamilia,
} from '../../domain/RepositorioDeCriancas'
import type { ArquivoDemo } from './ArquivoDemo'
import { criancasIniciais } from './criancas'
import { criancasDaFamilia } from './daFamilia'
import { cadastroDoLucas, fichaDaEquipe, fichaDaFamilia } from './fichas'

/** O cadastro do Lucas. A equipe e a família veem as mesmas mudanças. */
export class CadastroDemo implements EditorDeCadastro {
  private cadastro: Cadastro = cadastroDoLucas
  private status: StatusCrianca = 'Em acompanhamento'
  /** Vazia, a foto é a de cada tela do design. */
  private foto = ''
  private fotoEnviada = true
  private readonly relogio: Relogio

  constructor(relogio: Relogio) {
    this.relogio = relogio
  }

  async abrir() {
    return {
      cadastro: this.cadastro,
      status: this.status,
      foto: {
        endereco: this.foto || fichaDaEquipe.foto,
        enviada: this.fotoEnviada,
      },
    }
  }

  async salvar(_id: string, { campos, situacao }: MudancaNoCadastro) {
    this.cadastro = { ...this.cadastro, ...campos }
    this.status = situacao?.status ?? this.status
  }

  async trocarFoto(_id: string, foto: File) {
    this.foto = URL.createObjectURL(foto)
    this.fotoEnviada = true
  }

  async removerFoto() {
    this.foto = retrato(this.cadastro.nome)
    this.fotoEnviada = false
  }

  /** Sem mudanças, a ficha fica com os textos do design. */
  aplicarEm<F extends { foto: string }>(original: F): F {
    const ficha = this.foto ? { ...original, foto: this.foto } : original
    if (this.cadastro === cadastroDoLucas) return ficha
    return {
      ...ficha,
      ...descrever(this.cadastro, this.relogio.hoje()),
      status: this.status,
    }
  }
}

export class CriancasDemo implements RepositorioDeCriancas {
  private criancas = criancasIniciais
  private readonly relogio: Relogio
  private readonly cadastro: CadastroDemo
  private readonly arquivo: ArquivoDemo

  constructor(relogio: Relogio, cadastro: CadastroDemo, arquivo: ArquivoDemo) {
    this.relogio = relogio
    this.cadastro = cadastro
    this.arquivo = arquivo
  }

  async listar() {
    return this.arquivo.semArquivadas(this.criancas)
  }

  async cadastrar({ nome, nascimento, area }: NovaCrianca) {
    const idade = idadeEm(nascimento, this.relogio.hoje())
    const crianca: Crianca = {
      id: `nova-${this.criancas.length}`,
      nome,
      anos: idade.anos,
      idade: idadePorExtenso(idade),
      status: 'Em avaliação',
      tom: 'ambar',
      areas: [area],
      ativas: 0,
      total: 0,
      proxima: null,
      foto: retrato(nome),
    }
    this.criancas = [crianca, ...this.criancas]
    return { id: crianca.id }
  }

  /** A demonstração tem uma ficha completa, a do Lucas. */
  async obterFicha() {
    return this.arquivo.aplicarEm(this.cadastro.aplicarEm(fichaDaEquipe))
  }
}

export class CriancasDaFamiliaDemo implements RepositorioDeCriancasDaFamilia {
  private readonly cadastro: CadastroDemo
  private readonly arquivo: ArquivoDemo

  constructor(cadastro: CadastroDemo, arquivo: ArquivoDemo) {
    this.cadastro = cadastro
    this.arquivo = arquivo
  }

  async listar() {
    return this.arquivo.semArquivadas(criancasDaFamilia)
  }

  async obterFicha() {
    return this.arquivo.aplicarEm(this.cadastro.aplicarEm(fichaDaFamilia))
  }
}
