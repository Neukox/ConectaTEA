import type {
  RepositorioDeAnotacoes,
  RepositorioDeAnotacoesCompartilhadas,
} from '~/modules/anotacoes'
import type {
  RepositorioDeCriancas,
  RepositorioDeCriancasDaFamilia,
} from '~/modules/criancas'
import type { RepositorioDeMetas } from '~/modules/metas'
import type { DiretorioDeProfissionais } from '~/modules/profissionais'
import type { RepositorioDeSessoes } from '~/modules/sessoes'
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
      ...sessoes.map(({ id, crianca, criancaId, data, hora, prof }) => ({
        id,
        tipo: 'sessao' as const,
        titulo: `Sessão com ${crianca}`,
        detalhe: `${data} às ${hora} · ${prof.nome}`,
        crianca: criancaId,
      })),
      ...anotacoes.map(({ id, titulo, autor }) => ({
        id,
        tipo: 'anotacao' as const,
        titulo,
        detalhe: `Lucas Silva · ${autor}`,
        crianca: LUCAS,
      })),
      ...metas.map(({ id, titulo, valor }) => ({
        id,
        tipo: 'meta' as const,
        titulo,
        detalhe: `Lucas Silva · ${valor}% concluído`,
        crianca: LUCAS,
      })),
    ]
  }

  private async daFamilia(): Promise<Achado[]> {
    const { fontes } = this
    const [criancas, anotacoes] = await Promise.all([
      fontes.criancasDaFamilia.listar(),
      fontes.compartilhadas.listarCompartilhadas(LUCAS),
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
      ...anotacoes.map(({ id, titulo, autor }) => ({
        id,
        tipo: 'anotacao' as const,
        titulo,
        detalhe: `Lucas Silva · ${autor}`,
        crianca: LUCAS,
      })),
    ]
  }
}
