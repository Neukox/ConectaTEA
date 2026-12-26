import {
  Bell,
  CalendarDays,
  Contact,
  House,
  HousePlus,
  IdCard,
  Link as LinkIcone,
  Settings,
  SquarePen,
  UsersRound,
} from 'lucide-react'
import { rotas } from '~/shared/config/rotas'
import type { Perfil } from '~/shared/domain/perfil'
import type { Icone } from '~/shared/ui'
import { BarsIcon, TargetIcon } from '~/shared/ui/icones'

interface ItemMenu {
  para: string
  rotulo: string
  icone: Icone
}

const configuracoes: Record<Perfil, ItemMenu> = {
  profissional: {
    para: rotas.prof.configuracoes,
    rotulo: 'Configurações',
    icone: Settings,
  },
  responsavel: {
    para: rotas.resp.configuracoes,
    rotulo: 'Configurações',
    icone: Settings,
  },
}

export const menus: Record<Perfil, ItemMenu[]> = {
  profissional: [
    { para: rotas.prof.dashboard, rotulo: 'Dashboard', icone: House },
    { para: rotas.prof.criancas, rotulo: 'Crianças', icone: UsersRound },
    { para: rotas.prof.metas, rotulo: 'Metas', icone: TargetIcon },
    { para: rotas.prof.missoes, rotulo: 'Missões em casa', icone: HousePlus },
    { para: rotas.prof.progresso, rotulo: 'Progresso', icone: BarsIcon },
    { para: rotas.prof.sessoes, rotulo: 'Sessões', icone: CalendarDays },
    { para: rotas.prof.anotacoes, rotulo: 'Anotações', icone: SquarePen },
    { para: rotas.prof.notificacoes, rotulo: 'Notificações', icone: Bell },
    configuracoes.profissional,
  ],
  responsavel: [
    { para: rotas.resp.dashboard, rotulo: 'Dashboard', icone: House },
    { para: rotas.resp.criancas, rotulo: 'Minhas crianças', icone: UsersRound },
    { para: rotas.resp.metas, rotulo: 'Metas', icone: TargetIcon },
    { para: rotas.resp.missao, rotulo: 'Missão da semana', icone: HousePlus },
    { para: rotas.resp.progresso, rotulo: 'Progresso', icone: BarsIcon },
    { para: rotas.resp.sessoes, rotulo: 'Sessões', icone: CalendarDays },
    { para: rotas.resp.anotacoes, rotulo: 'Anotações', icone: SquarePen },
    { para: rotas.resp.passaporte, rotulo: 'Passaporte', icone: IdCard },
    { para: rotas.resp.vincular, rotulo: 'Vincular criança', icone: LinkIcone },
    { para: rotas.resp.notificacoes, rotulo: 'Notificações', icone: Bell },
    configuracoes.responsavel,
  ],
}

/** Telas fora do menu lateral: ficam no menu da conta e, no celular, em "Mais". */
export const extras: Record<Perfil, ItemMenu[]> = {
  profissional: [
    { para: rotas.prof.rede, rotulo: 'Rede de profissionais', icone: Contact },
  ],
  responsavel: [],
}

/** O que abre ao tocar no nome: as telas de fora do menu e as configurações. */
export const atalhosDaConta = (perfil: Perfil) => [
  ...extras[perfil],
  configuracoes[perfil],
]

/** Quatro destinos principais do menu de baixo; o restante fica em "Mais". */
export const principais: Record<
  Perfil,
  Array<[para: string, rotulo: string]>
> = {
  profissional: [
    [rotas.prof.dashboard, 'Início'],
    [rotas.prof.sessoes, 'Sessões'],
    [rotas.prof.criancas, 'Crianças'],
    [rotas.prof.anotacoes, 'Anotações'],
  ],
  responsavel: [
    [rotas.resp.dashboard, 'Início'],
    [rotas.resp.criancas, 'Crianças'],
    [rotas.resp.anotacoes, 'Anotações'],
    [rotas.resp.notificacoes, 'Avisos'],
  ],
}

/** O painel só fica ativo no próprio endereço; os outros itens, também nas telas internas. */
export const ehPainel = (para: string) =>
  para === rotas.prof.dashboard || para === rotas.resp.dashboard
