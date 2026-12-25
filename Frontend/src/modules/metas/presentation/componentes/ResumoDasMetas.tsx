import { Check, Clock, Pause, Play } from 'lucide-react'
import { TituloCartao } from '~/shared/layout/Pagina'
import { cx } from '~/shared/lib/cx'
import { Cartao, Selo, type Icone } from '~/shared/ui'
import { TargetIcon } from '~/shared/ui/icones'
import { Numero } from '~/shared/ui/Numero'
import type { StatusMeta } from '../../domain/meta'

const resumo: Array<{
  status?: StatusMeta
  rotulo: string
  icone: Icone
  estilo: string
  selo: string
}> = [
  {
    status: 'Em andamento',
    rotulo: 'Em andamento',
    icone: Play,
    estilo: 'from-[#e8faf6] to-[#f0fcfa]',
    selo: 'bg-[#d2f4ec] text-[#07a396] [&_svg]:fill-current',
  },
  {
    status: 'Concluída',
    rotulo: 'Concluídas',
    icone: Check,
    estilo: 'from-[#eaf3fe] to-[#f1f7ff]',
    selo: 'bg-[#cfe4fe] text-primary',
  },
  {
    status: 'Pausada',
    rotulo: 'Pausadas',
    icone: Pause,
    estilo: 'from-[#f3effe] to-[#f7f5fe]',
    selo: 'bg-[#e6dafd] text-[#8a2ff2] [&_svg]:fill-current [&_svg]:stroke-none',
  },
  {
    rotulo: 'Atrasadas',
    icone: Clock,
    estilo: 'from-[#fff6e4] to-[#fffaf0]',
    selo: 'bg-[#ffebc4] text-[#f08c00]',
  },
]

export function ResumoDasMetas({
  className,
  contar,
  atrasadas,
}: {
  className?: string
  contar: (status?: StatusMeta) => number
  atrasadas: number
}) {
  return (
    <Cartao
      className={cx(
        'atraso-1 animate-surgir relative px-17 pt-11 pb-15 lg:h-302',
        className,
      )}
    >
      <TituloCartao
        className='mb-9 gap-13'
        tituloClassName='fs-19'
        selo={
          <Selo
            tom='teal'
            icone={TargetIcon}
            className='size-50'
          />
        }
        titulo='Resumo das metas'
      />
      <ul className='grid grid-cols-2 gap-9'>
        {resumo.map((r) => (
          <li
            key={r.rotulo}
            className={cx(
              'rd-14 flex h-105 gap-11 bg-gradient-to-br pt-15 pl-14 lg:nth-[n+3]:h-101',
              r.estilo,
            )}
          >
            <span
              aria-hidden='true'
              className={cx(
                'grid size-54 place-items-center rounded-full',
                r.selo,
              )}
            >
              <r.icone
                className='size-27'
                strokeWidth={2.5}
              />
            </span>
            <div className='flex flex-col'>
              <span className='fs-15.5 order-2 mt-3 leading-22 whitespace-nowrap'>
                {r.rotulo}
              </span>
              <span className='fs-32 text-navy leading-40 font-extrabold'>
                {' '}
                <Numero valor={r.status ? contar(r.status) : atrasadas} />
              </span>
            </div>
          </li>
        ))}
      </ul>
    </Cartao>
  )
}
