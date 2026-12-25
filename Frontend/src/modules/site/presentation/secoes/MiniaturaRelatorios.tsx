import { rotas } from '~/shared/config/rotas'
import { cx } from '~/shared/lib/cx'
import { BarsIcon } from '~/shared/ui/icones'
import { CartaoRecurso } from '../componentes/CartaoRecurso'
import { miniatura } from './estilos'

export function MiniaturaRelatorios() {
  return (
    <CartaoRecurso
      ordem={4}
      icone={BarsIcon}
      tom='roxo'
      titulo='Relatórios'
      para={rotas.prof.progresso}
      texto={[
        'Acompanhe o progresso',
        'e gere relatórios do',
        'desenvolvimento.',
      ]}
      estilo='bg-[#f8f4fe]'
    >
      <div className={cx(miniatura, 'px-20 pt-12 lg:h-197')}>
        <p className='fs-16 text-navy leading-22 font-semibold'>
          Evolução geral
        </p>
        <p className='fs-15 leading-23'>Últimos 3 meses</p>
        <svg
          viewBox='0 0 190 118'
          className='mt-8 w-full'
        >
          <path
            d='M0 4v82h186M0 32h186M0 59h186M0 4h186'
            stroke='#e1e8f8'
            fill='none'
          />
          {(
            [
              [2, 21, 'Fev'],
              [50, 37, 'Mar'],
              [99, 57, 'Abr'],
              [148, 82, 'Mai'],
            ] as const
          ).map(([x, h, mes], i) => (
            <g key={mes}>
              <rect
                x={x}
                y={86 - h}
                width='28'
                height={h}
                rx='3'
                fill={['#a48df0', '#9b80ee', '#9384f0', '#8d9af6'][i]}
                className='animate-subir origin-bottom [transform-box:fill-box]'
              />
              <text
                x={x + 14}
                y='109'
                textAnchor='middle'
                fontSize='14.5'
                fill='#5d66a6'
              >
                {mes}
              </text>
            </g>
          ))}
        </svg>
      </div>
    </CartaoRecurso>
  )
}
