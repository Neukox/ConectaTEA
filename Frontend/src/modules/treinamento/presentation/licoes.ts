import type { Perfil } from '~/shared/domain/perfil'
import { licoes, type Licao } from './conteudo/roteiros'

export const todas = [...licoes.profissional, ...licoes.responsavel]
export const perfilDaLicao = (m: Licao): Perfil =>
  licoes.profissional.includes(m) ? 'profissional' : 'responsavel'

export function perfilDaRota(pathname: string): Perfil | null {
  if (pathname.startsWith('/profissional')) return 'profissional'
  if (pathname.startsWith('/responsavel')) return 'responsavel'
  return null
}
