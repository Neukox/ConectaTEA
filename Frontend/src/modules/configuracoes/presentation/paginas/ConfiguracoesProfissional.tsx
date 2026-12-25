import { Bell, Lock, Settings, UserRound } from 'lucide-react'
import { EncerrarConta } from '~/modules/autenticacao'
import { AppShell } from '~/shared/layout/AppShell'
import { CapiDoMenu } from '~/shared/layout/CapiMenu'
import { DataDeHoje } from '~/shared/layout/DataDeHoje'
import { CabecalhoPagina } from '~/shared/layout/Pagina'
import { cx } from '~/shared/lib/cx'
import { AbasMoveis } from '~/shared/ui/AbasMoveis'
import { ConfortoDeUso } from '~/shared/ui/ConfortoDeUso'
import { useAbas } from '~/shared/ui/useAbas'
import { Conta } from '../componentes/Conta'
import { EscolherAvisos } from '../componentes/EscolherAvisos'
import { PerfilProfissional } from '../componentes/PerfilProfissional'
import { PrecisaDeAjuda } from '../componentes/PrecisaDeAjuda'
import { Preferencias } from '../componentes/Preferencias'
import { Seguranca } from '../componentes/Seguranca'

export function ConfiguracoesProfissional() {
  const abas = useAbas<'perfil' | 'seguranca' | 'preferencias' | 'avisos'>(
    'perfil',
  )

  return (
    <AppShell
      perfil='profissional'
      capi={<CapiDoMenu perfil='profissional' />}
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
          <EscolherAvisos className={abas.em('avisos')} />
          <PrecisaDeAjuda className={abas.em('seguranca', 'avisos')} />
        </div>
        <EncerrarConta className={abas.em('seguranca')} />
      </div>
    </AppShell>
  )
}
