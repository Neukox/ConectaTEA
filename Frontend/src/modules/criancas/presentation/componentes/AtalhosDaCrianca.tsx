import { CalendarDays, House, SquarePen, UsersRound } from 'lucide-react'
import { Link } from 'react-router'
import { rotas } from '~/shared/config/rotas'
import { cx } from '~/shared/lib/cx'
import type { Icone } from '~/shared/ui'
import { BarsIcon, TargetIcon } from '~/shared/ui/icones'

const atalhos: Array<{
  rotulo: string
  icone: Icone
  /** Vazio na própria ficha. */
  para: string
  largura: string
}> = [
  {
    rotulo: 'Visão geral',
    icone: House,
    para: '',
    largura: 'lg:w-208 lg:pl-33',
  },
  {
    rotulo: 'Metas',
    icone: TargetIcon,
    para: rotas.prof.metas,
    largura: 'lg:ml-46 lg:w-180',
  },
  {
    rotulo: 'Progresso',
    icone: BarsIcon,
    para: rotas.prof.progresso,
    largura: 'lg:w-210',
  },
  {
    rotulo: 'Sessões',
    icone: CalendarDays,
    para: rotas.prof.sessoes,
    largura: 'lg:w-194',
  },
  {
    rotulo: 'Anotações',
    icone: SquarePen,
    para: rotas.prof.anotacoes,
    largura: 'lg:w-209',
  },
]

export function AtalhosDaCrianca() {
  return (
    <nav
      aria-label='Seções da criança'
      className='cartao rd-18 fs-14 lg:fs-17.5 mt-10 grid grid-cols-4 lg:mt-14 lg:flex lg:h-56 lg:items-stretch lg:pl-3'
    >
      {atalhos.map((aba, i) => (
        <Link
          key={aba.rotulo}
          to={aba.para}
          aria-current={i === 0 ? 'page' : undefined}
          className={cx(
            'flex min-h-64 flex-col items-center justify-center gap-4 border-b-3 whitespace-nowrap transition-colors lg:min-h-0 lg:flex-row lg:justify-start lg:gap-24',
            i === 0 && 'max-lg:hidden',
            aba.largura,
            i === 0
              ? 'border-primary text-primary-strong font-semibold'
              : 'hover:text-primary border-transparent text-[#37419a]',
          )}
        >
          <aba.icone
            className='size-25 shrink-0'
            strokeWidth={2}
          />
          {aba.rotulo}
        </Link>
      ))}
      <a
        href='#responsaveis'
        onClick={(e) => {
          e.preventDefault()
          document
            .getElementById('responsaveis')
            ?.scrollIntoView({ block: 'center' })
        }}
        className='hover:text-primary flex items-center gap-24 border-b-3 border-transparent whitespace-nowrap text-[#37419a] max-lg:hidden'
      >
        <UsersRound
          aria-hidden='true'
          className='size-25 shrink-0'
          strokeWidth={2}
        />
        Responsáveis
      </a>
    </nav>
  )
}
