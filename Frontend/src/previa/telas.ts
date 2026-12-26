import { rotas } from '~/shared/config/rotas'

/** Estudo de hero que não faz parte do site. */
export const ROTA_DO_HERO_ALTERNATIVO = '/hero-alternativo'

/** Telas na ordem de revisão: âncora, nome e endereço no app. */
const lista: Array<{ grupo: string; itens: Array<[string, string, string]> }> =
  [
    {
      grupo: 'Site',
      itens: [
        ['tela-home', 'Home completa', rotas.home],
        ['tela-hero', 'Hero principal', `${rotas.homeAmpliada}#hero`],
        ['tela-beneficios', 'Benefícios', `${rotas.homeAmpliada}#beneficios`],
        ['tela-solucoes', 'Soluções', `${rotas.homeAmpliada}#para-quem-e`],
        [
          'tela-recursos',
          'Recursos da plataforma',
          `${rotas.homeAmpliada}#recursos`,
        ],
        [
          'tela-como-funciona',
          'Como funciona',
          `${rotas.homeAmpliada}#como-funciona`,
        ],
        [
          'tela-seguranca',
          'Segurança e chamada',
          `${rotas.homeAmpliada}#seguranca`,
        ],
        ['tela-hero-alternativo', 'Hero alternativo', ROTA_DO_HERO_ALTERNATIVO],
      ],
    },
    {
      grupo: 'Acesso',
      itens: [
        ['tela-login', 'Login', rotas.login],
        ['tela-cadastro', 'Cadastro', rotas.registro],
        ['tela-recuperar', 'Recuperar senha', rotas.recuperar],
        ['tela-nova-senha', 'Nova senha', `${rotas.novaSenha}?token=previa`],
        [
          'tela-confirmar-email',
          'Confirmar e-mail',
          `${rotas.confirmarEmail}?token=previa`,
        ],
      ],
    },
    {
      grupo: 'Profissional',
      itens: [
        ['prof-dashboard', 'Dashboard', rotas.prof.dashboard],
        ['prof-criancas', 'Crianças', rotas.prof.criancas],
        ['prof-crianca', 'Detalhe da criança', rotas.prof.crianca],
        ['prof-metas', 'Metas', rotas.prof.metas],
        ['prof-progresso', 'Progresso', rotas.prof.progresso],
        ['prof-sessoes', 'Sessões', rotas.prof.sessoes],
        ['prof-anotacoes', 'Anotações', rotas.prof.anotacoes],
        ['prof-notificacoes', 'Notificações', rotas.prof.notificacoes],
        ['prof-configuracoes', 'Configurações', rotas.prof.configuracoes],
      ],
    },
    {
      grupo: 'Responsável',
      itens: [
        ['resp-dashboard', 'Dashboard', rotas.resp.dashboard],
        ['resp-criancas', 'Minhas crianças', rotas.resp.criancas],
        ['resp-crianca', 'Detalhe da criança', rotas.resp.crianca],
        ['resp-metas', 'Metas', rotas.resp.metas],
        ['resp-progresso', 'Progresso', rotas.resp.progresso],
        ['resp-sessoes', 'Sessões', rotas.resp.sessoes],
        ['resp-vincular', 'Vincular criança', rotas.resp.vincular],
        ['resp-anotacoes', 'Anotações', rotas.resp.anotacoes],
        ['resp-notificacoes', 'Notificações', rotas.resp.notificacoes],
      ],
    },
    {
      grupo: 'Novidades',
      itens: [
        ['prof-missoes', 'Missões em casa', rotas.prof.missoes],
        ['resp-missao', 'Missão da semana', rotas.resp.missao],
        ['resp-passaporte', 'Passaporte', rotas.resp.passaporte],
        [
          'resp-passaporte-aberto',
          'Passaporte para a escola',
          `${rotas.passaporte}/K7F2-9QDM`,
        ],
      ],
    },
  ]

export type Tela = {
  ancora: string
  nome: string
  grupo: string
  rota: string
}

export const telas: Tela[] = lista.flatMap(({ grupo, itens }) =>
  itens.map(([ancora, nome, rota]) => ({
    ancora,
    nome,
    grupo,
    rota,
  })),
)

export const grupos = lista.map((g) => g.grupo)

export function telaDaRota(pathname: string, hash: string) {
  return (
    telas.find((t) => t.rota === pathname + hash) ??
    telas.find((t) => t.rota.split('#')[0] === pathname)
  )
}
