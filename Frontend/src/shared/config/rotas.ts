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
  /** Aberto pelo e-mail do convite, com `?codigo=`. */
  convite: '/convite',
  prof: {
    dashboard: '/profissional',
    criancas: '/profissional/criancas',
    crianca: '/profissional/criancas/lucas-silva',
    vincular: '/profissional/vincular',
    metas: '/profissional/metas',
    missoes: '/profissional/missoes',
    progresso: '/profissional/progresso',
    sessoes: '/profissional/sessoes',
    anotacoes: '/profissional/anotacoes',
    /** Tudo o que a própria pessoa escreveu. */
    arquivoDeAnotacoes: '/profissional/anotacoes/arquivo',
    notificacoes: '/profissional/notificacoes',
    configuracoes: '/profissional/configuracoes',
    rede: '/profissional/profissionais',
    busca: '/profissional/busca',
  },
  resp: {
    dashboard: '/responsavel',
    criancas: '/responsavel/criancas',
    crianca: '/responsavel/criancas/lucas-silva',
    metas: '/responsavel/metas',
    missao: '/responsavel/missao',
    progresso: '/responsavel/progresso',
    sessoes: '/responsavel/sessoes',
    passaporte: '/responsavel/passaporte',
    vincular: '/responsavel/vincular',
    anotacoes: '/responsavel/anotacoes',
    notificacoes: '/responsavel/notificacoes',
    busca: '/responsavel/busca',
    configuracoes: '/responsavel/configuracoes',
  },
} as const

/** Ficha de uma criança, na área de quem está vendo. */
export const fichaDe = (perfil: Perfil, crianca: string) =>
  `${perfil === 'profissional' ? rotas.prof.criancas : rotas.resp.criancas}/${crianca}`

/** Tela que confere um convite, em cada perfil. */
export const vinculoDe: Record<Perfil, string> = {
  profissional: rotas.prof.vincular,
  responsavel: rotas.resp.vincular,
}

/** As mesmas telas, na área de quem está vendo. */
export const metasDe: Record<Perfil, string> = {
  profissional: rotas.prof.metas,
  responsavel: rotas.resp.metas,
}

export const anotacoesDe: Record<Perfil, string> = {
  profissional: rotas.prof.anotacoes,
  responsavel: rotas.resp.anotacoes,
}

/** Abre a agenda já nesta sessão. */
export const sessaoDe = (perfil: Perfil, sessao: string) =>
  `${perfil === 'profissional' ? rotas.prof.sessoes : rotas.resp.sessoes}?sessao=${sessao}`

export const buscaDe: Record<Perfil, string> = {
  profissional: rotas.prof.busca,
  responsavel: rotas.resp.busca,
}

/** Primeira tela de cada perfil depois do acesso. */
export const painelDe: Record<Perfil, string> = {
  profissional: rotas.prof.dashboard,
  responsavel: rotas.resp.dashboard,
}
