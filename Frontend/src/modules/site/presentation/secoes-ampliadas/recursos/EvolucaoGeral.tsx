import { ArrowUp, Heart, MessageCircle } from 'lucide-react'
import { useState } from 'react'
import { cx } from '~/shared/lib/cx'
import { Linhas, Seletor, type Icone } from '~/shared/ui'
import { painel } from './estilos'

const periodos = {
  6: {
    meses: ['Jan', 'Fev', 'Mar', 'Abr', 'Mai', 'Jun'],
    valores: [27, 39, 61, 58, 83, 100],
  },
  3: { meses: ['Abr', 'Mai', 'Jun'], valores: [58, 83, 100] },
} as const

const avancos: Array<[Icone, string, string[], string]> = [
  [
    ArrowUp,
    '+62%',
    ['Habilidades', 'sociais'],
    'text-teal-strong bg-[#dcf8f1]',
  ],
  [MessageCircle, '+48%', ['Comunicação'], 'text-primary-strong bg-[#e3f0ff]'],
  [Heart, '+35%', ['Autonomia'], 'text-[#d3204a] bg-[#ffe6ea]'],
]

export function EvolucaoGeral() {
  const [periodo, setPeriodo] = useState<6 | 3>(6)
  const { meses, valores } = periodos[periodo]
  const passo = 251 / meses.length
  return (
    <div
      className={cx(
        painel,
        'p-14 lg:absolute lg:top-14 lg:left-285 lg:h-250 lg:w-317 lg:px-16 lg:pt-10 lg:pb-0',
      )}
    >
      <div className='flex items-center justify-between'>
        <h4 className='fs-16.5 text-navy font-semibold tracking-[-0.03em] lg:pl-3'>
          Evolução geral
        </h4>
        <Seletor
          rotulo='Período da evolução geral'
          value={periodo}
          onChange={(e) => setPeriodo(Number(e.target.value) as 6 | 3)}
          className='h-32 w-148'
          selectClassName='fs-13.5 rd-10 !pr-26 pl-10 tracking-[-0.03em]'
        >
          <option value={6}>Últimos 6 meses</option>
          <option value={3}>Últimos 3 meses</option>
        </Seletor>
      </div>
      <svg
        viewBox='0 0 286 116'
        role='img'
        aria-label={`Evolução geral: ${meses.map((m, i) => `${m} ${valores[i]}%`).join(', ')}`}
        className='mt-10 w-full'
      >
        {[100, 75, 50, 25, 0].map((v, i) => {
          const y = [8, 30, 51, 72, 89][i]!
          return (
            <g key={v}>
              <path
                d={`M26 ${y}H284`}
                stroke='#e8edf9'
              />
              <text
                x='18'
                y={y + 4}
                textAnchor='end'
                fontSize='11.5'
                fill='#5d66a6'
              >
                {v}
              </text>
            </g>
          )
        })}
        {meses.map((mes, i) => {
          const h = (valores[i]! / 100) * 81
          const cx0 = 32 + passo * (i + 0.45)
          return (
            <g key={mes}>
              <rect
                x={cx0 - 14}
                y={89 - h}
                width='28'
                height={h}
                rx='4'
                fill={
                  [
                    '#c3aefb',
                    '#bba6fa',
                    '#a98df8',
                    '#a98df8',
                    '#a99bfb',
                    '#9a72fa',
                  ].slice(-meses.length)[i]
                }
                className='animate-subir origin-bottom [transform-box:fill-box]'
              />
              <text
                x={cx0}
                y='107'
                textAnchor='middle'
                fontSize='11.5'
                fill='#5d66a6'
              >
                {mes}
              </text>
            </g>
          )
        })}
      </svg>
      <ul className='mt-8 grid grid-cols-3 gap-10 text-center lg:-mx-3'>
        {avancos.map(([Icon, valor, rotulo, cor]) => (
          <li
            key={valor}
            className='rd-12 border border-[#eef2fb] pt-8 pb-5 lg:h-70'
          >
            <p
              className={cx(
                'fs-17 flex items-center justify-center gap-5 leading-24 font-semibold tracking-[-0.03em]',
                cor.split(' ')[0],
              )}
            >
              <span
                aria-hidden='true'
                className={cx(
                  'rd-6 grid size-24 place-items-center',
                  cor.split(' ')[1],
                )}
              >
                <Icon
                  className='size-16'
                  strokeWidth={2.6}
                />
              </span>
              {valor}
            </p>
            <p className='fs-13 mt-3 leading-15.5 lg:tracking-[-0.03em]'>
              <Linhas>{rotulo}</Linhas>
            </p>
          </li>
        ))}
      </ul>
    </div>
  )
}
