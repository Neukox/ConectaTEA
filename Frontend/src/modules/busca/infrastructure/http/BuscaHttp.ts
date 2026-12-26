import type { Perfil } from '~/shared/domain/perfil'
import type { Relogio } from '~/shared/domain/relogio'
import type { ClienteHttp } from '~/shared/infrastructure/ClienteHttp'
import {
  nomeDoTipo,
  type CriancaCitada,
  type ProfissionalCitado,
  type SessaoDaApi,
} from '~/shared/infrastructure/contrato'
import { diaEHora, emInstante, paraBr, somarDias } from '~/shared/lib/datas'
import { contem } from '~/shared/lib/texto'
import { MAXIMO_POR_TIPO, type Achado } from '../../domain/achado'
import type { ServicoDeBusca } from '../../domain/ServicoDeBusca'

interface CriancaDaLista {
  id: string
  nome: string
  profissionais: Array<{ nome: string; profissao: string | null }>
}

interface AnotacaoDaApi {
  id: string
  titulo: string
  crianca: CriancaCitada
  autor: ProfissionalCitado
}

interface MetaDaApi {
  id: string
  titulo: string
  progresso: number
  crianca: CriancaCitada
}

interface ProfissionalDaApi {
  id: string
  nome: string
  profissao: string | null
}

/** A API não procura nas sessões: lê as do último semestre em diante e filtra aqui. */
const DIAS_DE_SESSOES = 180
const MAXIMO_DE_SESSOES = 500

const juntar = (...partes: Array<string | null>) =>
  partes.filter(Boolean).join(' · ')

/** Reúne as buscas que a API oferece em cada assunto. */
export class BuscaHttp implements ServicoDeBusca {
  private readonly api: ClienteHttp
  private readonly relogio: Relogio

  constructor(api: ClienteHttp, relogio: Relogio) {
    this.api = api
    this.relogio = relogio
  }

  async buscar(texto: string, perfil: Perfil) {
    const daEquipe = perfil === 'profissional'
    const grupos = await Promise.all([
      this.criancas(texto, !daEquipe),
      this.sessoes(texto),
      this.anotacoes(texto),
      this.metas(texto),
      ...(daEquipe ? [this.profissionais(texto)] : []),
    ])
    return grupos.flat()
  }

  private async criancas(texto: string, comEquipe: boolean) {
    const criancas = await this.api.ler<CriancaDaLista[]>('/criancas')
    const achadas = criancas
      .filter(({ nome }) => contem(nome, texto))
      .map(({ id, nome }): Achado => ({
        id,
        tipo: 'crianca',
        titulo: nome,
        detalhe: 'Abrir a ficha',
        crianca: id,
      }))
    return [
      ...achadas.slice(0, MAXIMO_POR_TIPO),
      ...(comEquipe ? this.equipeDas(criancas, texto) : []),
    ]
  }

  /** A família procura entre quem já cuida das crianças dela. */
  private equipeDas(criancas: CriancaDaLista[], texto: string): Achado[] {
    return criancas
      .flatMap(({ id, nome: crianca, profissionais }) =>
        profissionais
          .filter((p) => contem(`${p.nome} ${p.profissao ?? ''}`, texto))
          .map((p) => ({
            id: `${id}-${p.nome}`,
            tipo: 'profissional' as const,
            titulo: p.nome,
            detalhe: juntar(p.profissao, `Acompanha ${crianca}`),
            crianca: id,
          })),
      )
      .slice(0, MAXIMO_POR_TIPO)
  }

  private async sessoes(texto: string): Promise<Achado[]> {
    const inicio = somarDias(this.relogio.hoje(), -DIAS_DE_SESSOES)
    const sessoes = await this.api.ler<SessaoDaApi[]>('/sessoes', {
      de: emInstante(inicio, '00:00'),
      limite: MAXIMO_DE_SESSOES,
    })
    return sessoes
      .filter(({ crianca, profissional, tipo }) =>
        contem(
          `${crianca.nome} ${profissional.nome} ${nomeDoTipo[tipo]}`,
          texto,
        ),
      )
      .slice(-MAXIMO_POR_TIPO)
      .reverse()
      .map(({ id, crianca, profissional, tipo, inicio }) => {
        const { dia, hora } = diaEHora(inicio)
        return {
          id,
          tipo: 'sessao',
          titulo: `${nomeDoTipo[tipo]} com ${crianca.nome}`,
          detalhe: juntar(`${paraBr(dia)} às ${hora}`, profissional.nome),
          crianca: crianca.id,
        }
      })
  }

  private async anotacoes(busca: string): Promise<Achado[]> {
    const anotacoes = await this.api.ler<AnotacaoDaApi[]>('/anotacoes', {
      busca,
      limite: MAXIMO_POR_TIPO,
    })
    return anotacoes.map(({ id, titulo, crianca, autor }) => ({
      id,
      tipo: 'anotacao',
      titulo,
      detalhe: juntar(crianca.nome, autor.nome),
      crianca: crianca.id,
    }))
  }

  private async metas(busca: string): Promise<Achado[]> {
    const metas = await this.api.ler<MetaDaApi[]>('/metas', { busca })
    return metas
      .slice(0, MAXIMO_POR_TIPO)
      .map(({ id, titulo, progresso, crianca }) => ({
        id,
        tipo: 'meta',
        titulo,
        detalhe: juntar(crianca.nome, `${progresso}% concluído`),
        crianca: crianca.id,
      }))
  }

  private async profissionais(busca: string): Promise<Achado[]> {
    const [eu, { itens }] = await Promise.all([
      this.api.ler<{ id: string }>('/profissionais/me'),
      this.api.ler<{ itens: ProfissionalDaApi[] }>('/profissionais', { busca }),
    ])
    return itens
      .filter(({ id }) => id !== eu.id)
      .slice(0, MAXIMO_POR_TIPO)
      .map(({ id, nome, profissao }) => ({
        id,
        tipo: 'profissional',
        titulo: nome,
        detalhe: profissao ?? 'Profissional',
      }))
  }
}
