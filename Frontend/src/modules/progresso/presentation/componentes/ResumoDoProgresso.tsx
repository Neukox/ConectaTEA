import { Star } from 'lucide-react'
import { Link } from 'react-router'
import { retratoNa, type CriancaEmFoco } from '~/modules/foco'
import { metasDe } from '~/shared/config/rotas'
import type { Perfil } from '~/shared/domain/perfil'
import { cx } from '~/shared/lib/cx'
import {
  Avatar,
  Cartao,
  Selo,
  SetaCircular,
  type Icone,
  type Tom,
} from '~/shared/ui'
import { BarsIcon, TargetIcon } from '~/shared/ui/icones'
import { Numero } from '~/shared/ui/Numero'
import type { IndicadoresDeProgresso } from '../../domain/resumo'

function PausaIcon({ className }: { className?: string }) {
  return (
    <svg
      viewBox='0 0 24 24'
      aria-hidden='true'
      className={className}
    >
      <circle
        cx='12'
        cy='12'
        r='11'
        fill='currentColor'
      />
      <path
        d='M9.5 8v8M14.5 8v8'
        stroke='#fff'
        strokeWidth='2.4'
        strokeLinecap='round'
      />
    </svg>
  )
}

const indicadores: Array<{
  de: keyof IndicadoresDeProgresso
  rotulo: string
  /** Quando há só uma. */
  um?: string
  icone: Icone
  tom: Tom
  fundo: string
}> = [
  {
    de: 'ativas',
    rotulo: 'Metas ativas',
    icone: TargetIcon,
    tom: 'teal',
    fundo: 'from-[#e6f9f5] to-[#effdf7]',
  },
  {
    de: 'emProgresso',
    rotulo: 'Metas em progresso',
    icone: BarsIcon,
    tom: 'azul',
    fundo: 'from-[#e7f3ff] to-[#f0f7ff]',
  },
  {
    de: 'concluidas',
    rotulo: 'Metas concluídas',
    icone: Star,
    tom: 'roxo',
    fundo: 'from-[#f0ecfe] to-[#f5f3fe] [&_.lucide-star]:fill-current',
  },
  {
    de: 'pausadas',
    rotulo: 'Metas pausadas',
    um: 'Meta pausada',
    icone: PausaIcon,
    tom: 'ambar',
    fundo: 'from-[#fff8e8] to-[#fff4dd]',
  },
]

/** A criança e os indicadores do período. */
export function ResumoDoProgresso({
  perfil,
  crianca,
  numeros,
}: {
  perfil: Perfil
  crianca: CriancaEmFoco
  numeros: IndicadoresDeProgresso
}) {
  return (
    <div className='grid gap-12 lg:grid-cols-[422fr_923fr]'>
      <Cartao
        aria-label='Criança'
        className='animate-surgir flex items-center gap-20 p-14 max-lg:hidden lg:h-128 lg:py-0 lg:pl-16'
      >
        <Avatar
          src={retratoNa(crianca, 'progresso')}
          className='size-104'
        />
        <div>
          <h2 className='fs-22.25 leading-27'>{crianca.nome}</h2>
          <p className='fs-16.75 leading-25'>{crianca.anos} anos</p>
          {crianca.desde && (
            <p className='fs-14.75 mt-2 leading-22'>
              em acompanhamento desde {crianca.desde}
            </p>
          )}
        </div>
      </Cartao>
      <Cartao
        aria-label='Indicadores'
        className='atraso-1 animate-surgir grid grid-cols-4 gap-6 p-6 lg:-mr-3 lg:h-132 lg:grid-cols-[219fr_220fr_221fr_207fr] lg:gap-14 lg:p-8'
      >
        {indicadores.map((i) => (
          <Link
            key={i.rotulo}
            to={metasDe[perfil]}
            className={cx(
              'group eleva rd-14 relative bg-gradient-to-br px-6 py-8 max-lg:text-center lg:px-20 lg:pt-3 lg:pb-10',
              i.fundo,
            )}
          >
            <Selo
              tom={i.tom}
              icone={i.icone}
              className='-ml-4 size-51 max-lg:hidden'
            />
            <span className='fs-25 text-navy mt-1 block leading-29 font-extrabold'>
              <Numero valor={numeros[i.de]} />
            </span>
            <span className='fs-13.5 lg:fs-14.75 block leading-17 text-[#3a458f] lg:leading-20 lg:whitespace-nowrap'>
              {(numeros[i.de] === 1 && i.um) || i.rotulo}
            </span>
            <SetaCircular className='absolute top-44 right-15 size-33 max-lg:hidden' />
          </Link>
        ))}
      </Cartao>
    </div>
  )
}
