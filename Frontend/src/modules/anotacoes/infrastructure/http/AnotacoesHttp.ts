import type { Relogio } from '~/shared/domain/relogio'
import type { ClienteHttp } from '~/shared/infrastructure/ClienteHttp'
import {
  autoriaDe,
  fotoDe,
  type ProfissionalCitado,
} from '~/shared/infrastructure/contrato'
import { diaEHora, quandoFoi } from '~/shared/lib/datas'
import type {
  Anotacao,
  AnotacaoCompartilhada,
  ConteudoDaAnotacao,
  EdicaoDeAnotacao,
  Leitor,
  NovaAnotacao,
  Tema,
} from '../../domain/anotacao'
import type {
  RepositorioDeAnotacoes,
  RepositorioDeAnotacoesCompartilhadas,
} from '../../domain/RepositorioDeAnotacoes'

interface AnotacaoDaApi {
  id: string
  autor: ProfissionalCitado
  titulo: string
  conteudo: string
  temas: string[]
  visibilidade: 'PRIVADA' | 'COMPARTILHADA'
  criadaEm: string
  podeEditar: boolean
}

interface MembroDaApi {
  usuarioId: string
  nome: string
  parentesco: string | null
  profissao: string | null
  fotoUrl: string | null
}

const caminhoDe = (id: string) => `/anotacoes/${encodeURIComponent(id)}`

const paraConteudo = ({
  titulo,
  conteudo,
  visibilidade,
}: ConteudoDaAnotacao) => ({
  titulo,
  conteudo,
  visibilidade: visibilidade === 'Privada' ? 'PRIVADA' : 'COMPARTILHADA',
})

const MAXIMO = 100
const NO_PAINEL = 3
const TONS: Array<Tema['tom']> = ['azul', 'roxo', 'teal']

/** O que a leitura da equipe e a da família têm em comum. */
class LeituraDeAnotacoes {
  protected readonly api: ClienteHttp
  private readonly relogio: Relogio

  constructor(api: ClienteHttp, relogio: Relogio) {
    this.api = api
    this.relogio = relogio
  }

  protected ler(filtros: {
    criancaId?: string
    visibilidade?: AnotacaoDaApi['visibilidade']
    limite?: number
  }) {
    return this.api.ler<AnotacaoDaApi[]>('/anotacoes', {
      limite: MAXIMO,
      ...filtros,
    })
  }

  protected quando(dados: AnotacaoDaApi) {
    return quandoFoi(dados.criadaEm, this.relogio.hoje())
  }

  protected traduzir(dados: AnotacaoDaApi) {
    const { nome, area, foto } = autoriaDe(dados.autor, this.api)
    return {
      id: dados.id,
      autor: nome,
      area,
      foto,
      titulo: dados.titulo,
      texto: [dados.conteudo],
      temas: dados.temas.map((tema, i) => ({
        nome: tema,
        tom: TONS[i % TONS.length]!,
      })),
    }
  }
}

export class AnotacoesHttp
  extends LeituraDeAnotacoes
  implements RepositorioDeAnotacoes
{
  async listar(criancaId: string) {
    return (await this.ler({ criancaId })).map((dados) => this.daEquipe(dados))
  }

  async listarUltimasDaEquipe() {
    const ultimas = await this.ler({
      visibilidade: 'COMPARTILHADA',
      limite: NO_PAINEL,
    })
    return ultimas.map((dados) => this.daEquipe(dados))
  }

  async listarLeitores(crianca: string): Promise<Leitor[]> {
    const [eu, { membros }] = await Promise.all([
      this.api.ler<{ id: string }>('/auth/me'),
      this.api.ler<{ membros: MembroDaApi[] }>(
        `/criancas/${encodeURIComponent(crianca)}/circulo`,
      ),
    ])
    const souEu = ({ usuarioId }: MembroDaApi) => usuarioId === eu.id
    return [
      ...membros.filter(souEu),
      ...membros.filter((membro) => !souEu(membro)),
    ].map((membro) => {
      const papel = membro.parentesco ?? membro.profissao
      const nome = [membro.nome.split(' ')[0], papel?.toLowerCase()]
      return {
        nome: souEu(membro) ? 'Você' : nome.filter(Boolean).join(', '),
        foto: fotoDe(membro, this.api),
      }
    })
  }

  criar({ crianca, sessao, ...conteudo }: NovaAnotacao) {
    return this.api.alterar<{ id: string }>('POST', '/anotacoes', {
      criancaId: crianca,
      sessaoId: sessao,
      ...paraConteudo(conteudo),
    })
  }

  async editar(id: string, { motivo, ...conteudo }: EdicaoDeAnotacao) {
    await this.api.alterar('PATCH', caminhoDe(id), {
      ...paraConteudo(conteudo),
      motivo,
    })
  }

  async apagar(id: string) {
    await this.api.alterar('DELETE', caminhoDe(id))
  }

  private daEquipe(dados: AnotacaoDaApi): Anotacao {
    const { dia, hora } = this.quando(dados)
    return {
      ...this.traduzir(dados),
      quando: `${dia}  •  ${hora}`,
      visibilidade:
        dados.visibilidade === 'PRIVADA' ? 'Privada' : 'Compartilhada',
      podeEditar: dados.podeEditar,
    }
  }
}

export class AnotacoesCompartilhadasHttp
  extends LeituraDeAnotacoes
  implements RepositorioDeAnotacoesCompartilhadas
{
  async listarCompartilhadas(criancaId: string) {
    return this.daFamilia(await this.ler({ criancaId }))
  }

  async listarUltimasCompartilhadas(criancaId: string) {
    return this.daFamilia(await this.ler({ criancaId, limite: NO_PAINEL }))
  }

  private daFamilia(anotacoes: AnotacaoDaApi[]): AnotacaoCompartilhada[] {
    return anotacoes.map((dados) => ({
      ...this.traduzir(dados),
      ...this.quando(dados),
      mes: diaEHora(dados.criadaEm).dia.slice(0, 7),
    }))
  }
}
