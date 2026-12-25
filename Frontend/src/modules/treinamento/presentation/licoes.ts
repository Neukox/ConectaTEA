import type { Perfil } from '~/shared/domain/perfil'
import { useSimulacao } from '~/shared/application/simulacao'
import { licoes, type Licao } from './conteudo/roteiros'

export const todas = [...licoes.profissional, ...licoes.responsavel]
export const perfilDaLicao = (m: Licao): Perfil =>
  licoes.profissional.includes(m) ? 'profissional' : 'responsavel'

/** As lições que fazem sentido agora: algumas só existem com os dados da simulação. */
export function useLicoes(): Record<Perfil, Licao[]> {
  const { ativa } = useSimulacao()
  return ativa ? licoes : licoesDaConta
}
const semSimulacao = (lista: Licao[]) => lista.filter((l) => !l.soNaSimulacao)
const licoesDaConta: Record<Perfil, Licao[]> = {
  profissional: semSimulacao(licoes.profissional),
  responsavel: semSimulacao(licoes.responsavel),
}

export function perfilDaRota(pathname: string): Perfil | null {
  if (pathname.startsWith('/profissional')) return 'profissional'
  if (pathname.startsWith('/responsavel')) return 'responsavel'
  return null
}
