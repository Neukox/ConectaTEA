import { fichaDe, rotas } from '~/shared/config/rotas'
import type { Perfil } from '~/shared/domain/perfil'
import type { Achado } from '../../domain/achado'

/** Onde o resultado mora. O que a família não tem em tela própria fica na ficha da criança. */
export function destinoDe(
  { id, tipo, titulo, crianca }: Achado,
  perfil: Perfil,
) {
  const daEquipe = perfil === 'profissional'
  if (tipo === 'anotacao')
    return daEquipe ? rotas.prof.anotacoes : rotas.resp.anotacoes
  if (daEquipe && tipo === 'sessao') return `${rotas.prof.sessoes}?sessao=${id}`
  if (daEquipe && tipo === 'meta') return rotas.prof.metas
  if (daEquipe && tipo === 'profissional')
    return `${rotas.prof.rede}?busca=${encodeURIComponent(titulo)}`
  return fichaDe(perfil, crianca!)
}
