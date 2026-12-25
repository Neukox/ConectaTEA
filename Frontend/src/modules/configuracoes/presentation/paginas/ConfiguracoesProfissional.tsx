import {
  Bell,
  CalendarDays,
  Lock,
  Mail,
  Settings,
  SquarePen,
  UserRound,
} from 'lucide-react'
import { useState } from 'react'
import { AppShell } from '~/shared/layout/AppShell'
import { CapiProfissional } from '~/shared/layout/CapiMenu'
import { DataDeHoje } from '~/shared/layout/DataDeHoje'
import { CabecalhoPagina } from '~/shared/layout/Pagina'
import { cx } from '~/shared/lib/cx'
import { Cartao, Interruptor, Selo, type Icone, type Tom } from '~/shared/ui'
import { AbasMoveis } from '~/shared/ui/AbasMoveis'
import { ConfortoDeUso } from '~/shared/ui/ConfortoDeUso'
import { TargetIcon } from '~/shared/ui/icones'
import { useAbas } from '~/shared/ui/useAbas'
import { useEmBreve } from '~/shared/ui/useEmBreve'
import { useConta } from '../../application/useConta'
import { Conta } from '../componentes/Conta'
import { PerfilProfissional } from '../componentes/PerfilProfissional'
import { PrecisaDeAjuda } from '../componentes/PrecisaDeAjuda'
import { Preferencias } from '../componentes/Preferencias'
import { Seguranca } from '../componentes/Seguranca'

const preferenciasDeAviso: Array<{
  id: string
  titulo: string
  texto: string
  icone: Icone
  tom: Tom
}> = [
  {
    id: 'sessoes',
    titulo: 'Sessões e atendimentos',
    texto: 'Lembretes, confirmações e alterações de sessões.',
    icone: CalendarDays,
    tom: 'gelo',
  },
  {
    id: 'metas',
    titulo: 'Metas e progresso',
    texto: 'Atualizações sobre metas das crianças que você acompanha.',
    icone: TargetIcon,
    tom: 'teal',
  },
  {
    id: 'anotacoes',
    titulo: 'Anotações',
    texto: 'Avisos sobre novas anotações e compartilhamentos.',
    icone: SquarePen,
    tom: 'roxo',
  },
  {
    id: 'novidades',
    titulo: 'Novidades da plataforma',
    texto: 'Atualizações de recursos e melhorias.',
    icone: Bell,
    tom: 'roxo',
  },
  {
    id: 'emails',
    titulo: 'E-mails informativos',
    texto: 'Receba resumos e comunicados importantes.',
    icone: Mail,
    tom: 'gelo',
  },
]

export function ConfiguracoesProfissional() {
  const abas = useAbas<'perfil' | 'seguranca' | 'preferencias' | 'avisos'>(
    'perfil',
  )
  const { demonstracao } = useConta()
  const emBreve = useEmBreve()
  const [avisos, setAvisos] = useState<Record<string, boolean>>(
    Object.fromEntries(preferenciasDeAviso.map((p) => [p.id, true])),
  )
  const linhaAviso = (p: (typeof preferenciasDeAviso)[number]) => (
    <li
      key={p.id}
      className='flex min-h-58 items-center lg:min-h-44.5'
    >
      <Selo
        tom={p.tom}
        icone={p.icone}
        className='size-42'
        iconeClassName='size-22'
      />
      <div className='mr-12 ml-20 min-w-0 flex-1'>
        <h3 className='fs-15.5 lg:fs-13.5 leading-20 font-semibold tracking-[-0.025em] text-[#141a78] lg:leading-18'>
          {p.titulo}
        </h3>
        <p className='fs-14 lg:fs-12.25 leading-18 tracking-[-0.03em] lg:leading-17 lg:whitespace-nowrap'>
          {p.texto}
        </p>
      </div>
      <Interruptor
        rotulo={p.titulo}
        ligado={avisos[p.id] ?? false}
        aoMudar={(v) =>
          demonstracao
            ? setAvisos((a) => ({ ...a, [p.id]: v }))
            : emBreve('Escolher as notificações')()
        }
        className='h-24 w-44'
      />
    </li>
  )

  return (
    <AppShell
      perfil='profissional'
      capi={<CapiProfissional />}
    >
      <div className='lg:pr-34 lg:pl-22'>
        <CabecalhoPagina
          titulo='Configurações'
          subtitulo='Gerencie seu perfil, preferências e segurança no ConectaTEA.'
          tituloClassName='fs-39.5'
          subtituloClassName='fs-20.75'
          className='lg:h-115 lg:pt-21 lg:pl-5'
        />
        <DataDeHoje className='mb-16 w-fit max-lg:hidden lg:absolute lg:top-44 lg:right-109 lg:mb-0 lg:w-306' />

        <AbasMoveis
          rotulo='Partes das configurações'
          abas={abas}
          itens={[
            { id: 'perfil', rotulo: 'Perfil', icone: UserRound },
            { id: 'seguranca', rotulo: 'Segurança', icone: Lock },
            { id: 'preferencias', rotulo: 'Ajustes', icone: Settings },
            { id: 'avisos', rotulo: 'Avisos', icone: Bell },
          ]}
        />
        <div className='grid gap-14 lg:grid-cols-[836fr_507fr]'>
          <div className={abas.em('perfil')}>
            <PerfilProfissional />
          </div>
          <Conta className={abas.em('perfil')} />
        </div>

        <div className='grid gap-14 lg:mt-13 lg:grid-cols-[666fr_677fr]'>
          <Seguranca className={abas.em('seguranca')} />

          <Preferencias className={abas.em('preferencias')} />
        </div>

        <div className={cx('lg:mt-13', abas.em('preferencias'))}>
          <ConfortoDeUso className='shadow-card bg-white! max-lg:mt-12' />
        </div>

        <div className='grid gap-12 lg:mt-13 lg:grid-cols-[896fr_449fr]'>
          <Cartao
            className={cx(
              'atraso-4 animate-surgir px-18 pt-7 pb-12',
              abas.em('avisos'),
            )}
          >
            <div className='flex flex-wrap items-center gap-17'>
              <Selo
                quadrado
                tom='ambar'
                icone={Bell}
                className='size-42 lg:w-48'
              />
              <h2 className='fs-19.25'>Notificações</h2>
              <p className='fs-13.75'>
                Escolha quais notificações deseja receber.
              </p>
            </div>
            <div className='grid gap-x-26 lg:grid-cols-[447fr_377fr] lg:pr-6'>
              <ul>{preferenciasDeAviso.slice(0, 3).map(linhaAviso)}</ul>
              <ul className='lg:[&>li]:min-h-52'>
                {preferenciasDeAviso.slice(3).map(linhaAviso)}
              </ul>
            </div>
          </Cartao>
          <PrecisaDeAjuda className={abas.em('seguranca', 'avisos')} />
        </div>
      </div>
    </AppShell>
  )
}
