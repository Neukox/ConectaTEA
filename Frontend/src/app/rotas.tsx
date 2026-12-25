import { Navigate, type RouteObject } from 'react-router'
import { rotasDeAnotacoes } from '~/modules/anotacoes'
import { rotasDeAutenticacao } from '~/modules/autenticacao'
import { rotasDeBusca } from '~/modules/busca'
import { rotasDeConfiguracoes } from '~/modules/configuracoes'
import { rotasDeCriancas } from '~/modules/criancas'
import { rotasDeMetas } from '~/modules/metas'
import { rotasDeMissoes } from '~/modules/missoes'
import { rotasDeNotificacoes } from '~/modules/notificacoes'
import { rotasDePainel } from '~/modules/painel'
import { rotasDePassaporte } from '~/modules/passaporte'
import { rotasDeProfissionais } from '~/modules/profissionais'
import { rotasDeProgresso } from '~/modules/progresso'
import { rotasDeSessoes } from '~/modules/sessoes'
import { rotasDeSite } from '~/modules/site'
import { rotasDeVinculos } from '~/modules/vinculos'
import { rotas } from '~/shared/config/rotas'
import { AreaLogada } from './AreaLogada'
import { NaoEncontrada } from './NaoEncontrada'

const modulos = [
  rotasDeAnotacoes,
  rotasDeAutenticacao,
  rotasDeBusca,
  rotasDeConfiguracoes,
  rotasDeCriancas,
  rotasDeMetas,
  rotasDeMissoes,
  rotasDeNotificacoes,
  rotasDePainel,
  rotasDePassaporte,
  rotasDeProfissionais,
  rotasDeProgresso,
  rotasDeSessoes,
  rotasDeSite,
  rotasDeVinculos,
]

/** Endereços da versão anterior, que podem estar em favoritos e em e-mails já enviados. */
const enderecosAntigos: Record<string, string> = {
  '/login': rotas.login,
  '/register': rotas.registro,
  '/dashboard': rotas.login,
  '/profissional/dashboard': rotas.prof.dashboard,
  '/profissional/perfil': rotas.prof.configuracoes,
  '/profissional/perfil/editar': rotas.prof.configuracoes,
  '/responsavel/dashboard': rotas.resp.dashboard,
  '/responsavel/vincular-crianca': rotas.resp.vincular,
}

export const rotasDoApp: RouteObject[] = [
  ...modulos.flatMap((m) => m.publicas ?? []),
  {
    element: <AreaLogada perfil='profissional' />,
    children: modulos.flatMap((m) => m.profissional ?? []),
  },
  {
    element: <AreaLogada perfil='responsavel' />,
    children: modulos.flatMap((m) => m.responsavel ?? []),
  },
  ...Object.entries(enderecosAntigos).map(([path, para]) => ({
    path,
    element: (
      <Navigate
        replace
        to={para}
      />
    ),
  })),
  { path: '*', element: <NaoEncontrada /> },
]
