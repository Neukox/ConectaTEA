import {
  anotacoesDe,
  fichaDe,
  metasDe,
  rotas,
  sessaoDe,
} from '~/shared/config/rotas'
import type { Perfil } from '~/shared/domain/perfil'
import type { Achado } from '../../domain/achado'

/** Onde o resultado mora. O que a família não tem em tela própria fica na ficha da criança. */
export function destinoDe(
  { id, tipo, titulo, crianca }: Achado,
  perfil: Perfil,
) {
  if (tipo === 'anotacao') return anotacoesDe[perfil]
  if (tipo === 'sessao') return sessaoDe(perfil, id)
  if (tipo === 'meta') return metasDe[perfil]
  if (perfil === 'profissional' && tipo === 'profissional')
    return `${rotas.prof.rede}?busca=${encodeURIComponent(titulo)}`
  return fichaDe(perfil, crianca!)
}
