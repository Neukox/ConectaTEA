import type {
  RepositorioDeAnotacoes,
  RepositorioDeAnotacoesCompartilhadas,
} from '~/modules/anotacoes'
import type {
  RepositorioDeCriancas,
  RepositorioDeCriancasDaFamilia,
} from '~/modules/criancas'
import type { Meta, RepositorioDeMetas } from '~/modules/metas'
import type { DiretorioDeProfissionais } from '~/modules/profissionais'
import type { RepositorioDeSessoes, Sessao } from '~/modules/sessoes'
import type { Perfil } from '~/shared/domain/perfil'
import { contem } from '~/shared/lib/texto'
import type { Achado } from '../../domain/achado'
import type { ServicoDeBusca } from '../../domain/ServicoDeBusca'

export interface FontesDaBusca {
  criancas: RepositorioDeCriancas
  criancasDaFamilia: RepositorioDeCriancasDaFamilia
  sessoes: RepositorioDeSessoes
  anotacoes: RepositorioDeAnotacoes
  compartilhadas: RepositorioDeAnotacoesCompartilhadas
  metas: RepositorioDeMetas
  profissionais: DiretorioDeProfissionais
}

/** As fichas da demonstração são todas do Lucas. */
const LUCAS = 'lucas-silva'

const sessaoAchada = (sessao: Sessao): Achado => ({
  id: sessao.id,
  tipo: 'sessao',
  titulo: `Sessão com ${sessao.crianca}`,
  detalhe: `${sessao.data} às ${sessao.hora} · ${sessao.prof.nome}`,
  crianca: sessao.criancaId,
})

const metaAchada = ({ id, titulo, valor }: Meta): Achado => ({
  id,
  tipo: 'meta',
  titulo,
  detalhe: `Lucas Silva · ${valor}% concluído`,
  crianca: LUCAS,
})

/** Procura no que os outros módulos da demonstração mostram. */
export class BuscaDemo implements ServicoDeBusca {
  private readonly fontes: FontesDaBusca

  constructor(fontes: FontesDaBusca) {
    this.fontes = fontes
  }

  async buscar(texto: string, perfil: Perfil) {
    const tudo =
      perfil === 'profissional' ? await this.daEquipe() : await this.daFamilia()
    return tudo.filter(({ titulo, detalhe }) =>
      contem(`${titulo} ${detalhe}`, texto),
    )
  }

  private async daEquipe(): Promise<Achado[]> {
    const { fontes } = this
    const [criancas, sessoes, anotacoes, metas, { itens }] = await Promise.all([
      fontes.criancas.listar(),
      fontes.sessoes.listar(),
      fontes.anotacoes.listar(LUCAS),
      fontes.metas.listar(LUCAS),
      fontes.profissionais.buscar({ texto: '', area: '' }, 1),
    ])
    return [
      ...criancas.map(({ id, nome, idade }) => ({
        id,
        tipo: 'crianca' as const,
        titulo: nome,
        detalhe: idade,
        crianca: id,
      })),
      ...itens.map(({ id, nome, profissao }) => ({
        id,
        tipo: 'profissional' as const,
        titulo: nome,
        detalhe: profissao,
      })),
      ...sessoes.map(sessaoAchada),
      ...anotacoes.map(({ id, titulo, autor }) => ({
        id,
        tipo: 'anotacao' as const,
        titulo,
        detalhe: `Lucas Silva · ${autor}`,
        crianca: LUCAS,
      })),
      ...metas.map(metaAchada),
    ]
  }

  private async daFamilia(): Promise<Achado[]> {
    const { fontes } = this
    const [criancas, sessoes, anotacoes, metas] = await Promise.all([
      fontes.criancasDaFamilia.listar(),
      fontes.sessoes.listarDaCrianca(LUCAS),
      fontes.compartilhadas.listarCompartilhadas(LUCAS),
      fontes.metas.listar(LUCAS),
    ])
    return [
      ...criancas.map(({ id, nome, status }) => ({
        id,
        tipo: 'crianca' as const,
        titulo: nome,
        detalhe: status,
        crianca: id,
      })),
      ...criancas.flatMap(({ id, nome, profissionais }) =>
        profissionais.map(([profissional, area]) => ({
          id: `${id}-${profissional}`,
          tipo: 'profissional' as const,
          titulo: profissional,
          detalhe: `${area} · Acompanha ${nome}`,
          crianca: id,
        })),
      ),
      ...sessoes.map(sessaoAchada),
      ...anotacoes.map(({ id, titulo, autor }) => ({
        id,
        tipo: 'anotacao' as const,
        titulo,
        detalhe: `Lucas Silva · ${autor}`,
        crianca: LUCAS,
      })),
      ...metas.map(metaAchada),
    ]
  }
}
