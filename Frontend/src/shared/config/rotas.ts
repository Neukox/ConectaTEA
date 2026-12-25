import type { Perfil } from '~/shared/domain/perfil'

/** Endereços da aplicação em um só lugar. */
export const rotas = {
  home: '/',
  homeAmpliada: '/home-ampliada',
  login: '/entrar',
  registro: '/criar-conta',
  recuperar: '/recuperar-senha',
  /** Abertos pelos links dos e-mails, com `?token=`. */
  novaSenha: '/redefinir-senha',
  confirmarEmail: '/verificar-email',
  /** Página que a escola ou outro profissional abre pelo link, sem conta. */
  passaporte: '/passaporte',
  prof: {
    dashboard: '/profissional',
    criancas: '/profissional/criancas',
    crianca: '/profissional/criancas/lucas-silva',
    metas: '/profissional/metas',
    missoes: '/profissional/missoes',
    progresso: '/profissional/progresso',
    sessoes: '/profissional/sessoes',
    anotacoes: '/profissional/anotacoes',
    notificacoes: '/profissional/notificacoes',
    configuracoes: '/profissional/configuracoes',
  },
  resp: {
    dashboard: '/responsavel',
    criancas: '/responsavel/criancas',
    crianca: '/responsavel/criancas/lucas-silva',
    missao: '/responsavel/missao',
    passaporte: '/responsavel/passaporte',
    vincular: '/responsavel/vincular',
    anotacoes: '/responsavel/anotacoes',
    notificacoes: '/responsavel/notificacoes',
  },
} as const

/** Primeira tela de cada perfil depois do acesso. */
export const painelDe: Record<Perfil, string> = {
  profissional: rotas.prof.dashboard,
  responsavel: rotas.resp.dashboard,
}
