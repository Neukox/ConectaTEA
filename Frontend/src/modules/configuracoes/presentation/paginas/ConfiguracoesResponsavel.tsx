import { Bell, Lock, Settings, UserRound } from 'lucide-react'
import { EncerrarConta } from '~/modules/autenticacao'
import { AppShell } from '~/shared/layout/AppShell'
import { CapiDoMenu } from '~/shared/layout/CapiMenu'
import { CabecalhoPagina } from '~/shared/layout/Pagina'
import { cx } from '~/shared/lib/cx'
import { AbasMoveis } from '~/shared/ui/AbasMoveis'
import { ConfortoDeUso } from '~/shared/ui/ConfortoDeUso'
import { useAbas } from '~/shared/ui/useAbas'
import { ContaDaFamilia } from '../componentes/ContaDaFamilia'
import { EscolherAvisos } from '../componentes/EscolherAvisos'
import { PerfilDaFamilia } from '../componentes/PerfilDaFamilia'
import { PrecisaDeAjuda } from '../componentes/PrecisaDeAjuda'
import { Preferencias } from '../componentes/Preferencias'
import { Seguranca } from '../componentes/Seguranca'

export function ConfiguracoesResponsavel() {
  const abas = useAbas<'perfil' | 'seguranca' | 'preferencias' | 'avisos'>(
    'perfil',
  )
  return (
    <AppShell
      perfil='responsavel'
      capi={
        <CapiDoMenu
          perfil='responsavel'
          linhas={[
            'Aqui você cuida',
            'dos seus dados',
            'e deixa o ConectaTEA',
            'do seu jeito.',
          ]}
        />
      }
    >
      <div className='lg:pr-20 lg:pl-18'>
        <CabecalhoPagina
          titulo='Configurações'
          subtitulo='Cuide dos seus dados, da segurança e dos avisos que quer receber.'
          className='lg:h-105 lg:pl-18'
        />
        <AbasMoveis
          rotulo='Partes das configurações'
          abas={abas}
          itens={[
            { id: 'perfil', rotulo: 'Dados', icone: UserRound },
            { id: 'seguranca', rotulo: 'Segurança', icone: Lock },
            { id: 'preferencias', rotulo: 'Ajustes', icone: Settings },
            { id: 'avisos', rotulo: 'Avisos', icone: Bell },
          ]}
        />
        <div className='grid gap-14 lg:grid-cols-[836fr_507fr]'>
          <div className={abas.em('perfil')}>
            <PerfilDaFamilia />
          </div>
          <ContaDaFamilia className={abas.em('perfil')} />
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
