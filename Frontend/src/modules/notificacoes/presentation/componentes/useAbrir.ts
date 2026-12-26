import { useNavigate } from 'react-router'
import { focar } from '~/modules/foco'
import { fichaDe, rotas } from '~/shared/config/rotas'
import type { Perfil } from '~/shared/domain/perfil'
import type { Assunto, Notificacao } from '../../domain/notificacao'

/** O que não aparece aqui abre a ficha da criança. */
const telaDe: Record<Perfil, Partial<Record<Assunto, string>>> = {
  profissional: {
    anotacao: rotas.prof.anotacoes,
    sessao: rotas.prof.sessoes,
    meta: rotas.prof.metas,
    missao: rotas.prof.missoes,
  },
  responsavel: {
    anotacao: rotas.resp.anotacoes,
    sessao: rotas.resp.sessoes,
    meta: rotas.resp.metas,
    missao: rotas.resp.missao,
    passaporte: rotas.resp.passaporte,
  },
}

/** Leva à tela do assunto, já na criança certa. */
export function useAbrir(perfil: Perfil) {
  const navegar = useNavigate()
  return ({ sobre }: Notificacao) => {
    if (!sobre) return navegar(telaDe[perfil].anotacao!)
    focar(sobre.crianca)
    return navegar(
      telaDe[perfil][sobre.assunto] ?? fichaDe(perfil, sobre.crianca),
    )
  }
}
