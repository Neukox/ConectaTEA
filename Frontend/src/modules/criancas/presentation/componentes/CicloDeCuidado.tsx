import { useState, type ReactNode } from 'react'
import { cx } from '~/shared/lib/cx'

export interface NoDoCiclo {
  nome: string
  papel: string
  foto: string
  icone: ReactNode
}

/** Nos cantos: superior esquerdo, superior direito, inferior direito e inferior esquerdo. */
export type Relacoes = [string[], string[], string[], string[]]

interface Props {
  centro: { nome: string; idade: string; foto: string }
  /** Ordem: topo, direita, base, esquerda. */
  nos: [NoDoCiclo, NoDoCiclo, NoDoCiclo, NoDoCiclo]
  relacoes: Relacoes
  className?: string
}

const estiloNo = [
  'left-1/2 top-0 -translate-x-1/2 w-174 h-118 rd-24 bg-[#ffe6ec]',
  'right-0 top-161 w-165 h-124 rd-22 bg-[#f0eafe]',
  'left-1/2 top-331 -translate-x-1/2 w-174 h-126 rd-26 bg-[#dff7f2]',
  'left-0 top-161 w-163 h-124 rd-22 bg-[#fff3dc]',
]
const papelNo = [
  'text-[#b8325e]',
  'text-[#6b4bc0]',
  'text-[#06796f]',
  'text-body',
]
const estiloRelacao = [
  'left-5 top-67 w-157 h-66 bg-[#e8f2fe] text-[#44609f]',
  'right-6 top-69 w-157 h-54 bg-[#ffedf1] text-[#b8325e]',
  'right-6 top-312 w-157 h-64 bg-[#f2edfe] text-[#5a45b8]',
  'left-4 top-312 w-177 h-52 bg-[#fff6e4] text-[#94600a]',
]

const posicaoMovel = [
  'left-1/2 top-0 -translate-x-1/2',
  'right-0 top-1/2 -translate-y-1/2',
  'bottom-0 left-1/2 -translate-x-1/2',
  'left-0 top-1/2 -translate-y-1/2',
]

/** Versão de toque: a pessoa escolhe quem quer conhecer e lê o papel dela embaixo. */
function CicloMovel({ centro, nos, relacoes }: Omit<Props, 'className'>) {
  const [escolhido, setEscolhido] = useState(0)
  const no = nos[escolhido]!
  return (
    <div className='lg:hidden'>
      <div className='relative mx-auto size-270'>
        <svg
          viewBox='0 0 270 270'
          fill='none'
          aria-hidden='true'
          className='absolute inset-0 -rotate-90'
        >
          <circle
            cx='135'
            cy='135'
            r='98'
            stroke='#dbe7fb'
            strokeWidth='3'
          />
          <circle
            cx='135'
            cy='135'
            r='98'
            stroke='#12a698'
            strokeWidth='4'
            strokeLinecap='round'
            pathLength='4'
            strokeDasharray='1 3'
            className='transition-[stroke-dashoffset] duration-500 ease-out'
            style={{ strokeDashoffset: 0.5 - escolhido }}
          />
        </svg>
        <div className='absolute inset-0 m-auto grid size-112 place-content-center justify-items-center rounded-full bg-[#dcedff]'>
          <img
            src={centro.foto}
            alt=''
            className='size-66 rounded-full border-2 border-white'
          />
          <p className='fs-14 text-navy leading-18 font-bold'>
            {centro.nome.split(' ')[0]}
          </p>
        </div>
        {nos.map((n, i) => (
          <button
            key={n.nome}
            type='button'
            aria-pressed={i === escolhido}
            aria-label={`${n.nome}, ${n.papel}`}
            onClick={() => setEscolhido(i)}
            className={cx('absolute rounded-full', posicaoMovel[i])}
          >
            <img
              src={n.foto}
              alt=''
              className={cx(
                'shadow-card size-74 rounded-full border-4 transition duration-300',
                i === escolhido ? 'scale-108 border-[#12a698]' : 'border-white',
              )}
            />
          </button>
        ))}
      </div>
      <div
        key={escolhido}
        role='status'
        className='rd-18 animate-surgir mt-14 flex items-center gap-12 bg-[#f1f8ff] px-16 py-13'
      >
        {no.icone}
        <div>
          <p className='fs-17 text-navy leading-22 font-bold'>{no.nome}</p>
          <p className='fs-15 leading-20'>{no.papel}</p>
          <p className='fs-15.5 text-ink mt-3 leading-21'>
            {relacoes[escolhido]!.join(' ')}.
          </p>
        </div>
      </div>
    </div>
  )
}

/** Diagrama do círculo de cuidado; no celular e no tablet vira uma roda de toque. */
export function CicloDeCuidado({ centro, nos, relacoes, className }: Props) {
  return (
    <>
      <div
        className={cx(
          'relative mx-auto hidden h-458 w-514 lg:block',
          className,
        )}
      >
        <svg
          viewBox='0 0 514 458'
          fill='none'
          aria-hidden='true'
          className='absolute inset-0 size-full'
          strokeWidth='3'
          strokeLinecap='round'
          strokeLinejoin='round'
        >
          <g stroke='#4c9bff'>
            <path
              d='M126 66q14-12 31-17M150 46l8 3-4 8'
              pathLength='1'
              strokeDasharray='1'
              className='animate-tracar'
            />
            <path
              d='M85 134l-2 15M78 143l5 7 6-5'
              pathLength='1'
              strokeDasharray='1'
              className='animate-tracar'
            />
            <path
              d='M255 139v-15M249 129l6-6 6 6'
              pathLength='1'
              strokeDasharray='1'
              className='animate-tracar'
            />
            <path
              d='M181 206h-13M174 200l-6 6 6 6'
              pathLength='1'
              strokeDasharray='1'
              className='animate-tracar'
            />
            <path
              d='M329 206h13M336 200l6 6-6 6'
              pathLength='1'
              strokeDasharray='1'
              className='animate-tracar'
            />
          </g>
          <g stroke='#e9527f'>
            <path
              d='M386 69q-16-14-32-19M361 45l-8 4 4 8'
              pathLength='1'
              strokeDasharray='1'
              className='animate-tracar'
            />
            <path
              d='M423 124l6 24M422 143l7 7 5-8'
              pathLength='1'
              strokeDasharray='1'
              className='animate-tracar'
            />
          </g>
          <g stroke='#9d66f2'>
            <path
              d='M421 312l3-16M417 301l7-6 6 7'
              pathLength='1'
              strokeDasharray='1'
              className='animate-tracar'
            />
            <path
              d='M379 374q-14 13-29 18M355 385l-6 7 9 2'
              pathLength='1'
              strokeDasharray='1'
              className='animate-tracar'
            />
          </g>
          <g stroke='#ffae2b'>
            <path
              d='M88 312l-3-16M80 301l5-6 7 5'
              pathLength='1'
              strokeDasharray='1'
              className='animate-tracar'
            />
          </g>
          <g stroke='#3cc9b5'>
            <path
              d='M121 366q16 17 34 24M150 381l6 9-10 1'
              pathLength='1'
              strokeDasharray='1'
              className='animate-tracar'
            />
            <path
              d='M255 296v25M249 316l6 6 6-6'
              pathLength='1'
              strokeDasharray='1'
              className='animate-tracar'
            />
          </g>
        </svg>

        <div className='absolute top-141 left-1/2 flex size-148 -translate-x-1/2 flex-col items-center rounded-full bg-[radial-gradient(circle,#dcedff,#cfe6ff)]'>
          <img
            src={centro.foto}
            alt=''
            className='mt-8 size-96 rounded-full border-2 border-white'
          />
          <p className='fs-16.5 text-navy leading-18 font-bold'>
            {centro.nome}
          </p>
          <p className='fs-14 leading-21'>{centro.idade}</p>
        </div>

        {nos.map((no, i) => (
          <div
            key={no.nome}
            className={cx('eleva animate-aparecer absolute', estiloNo[i])}
            style={{ animationDelay: `${200 + i * 160}ms` }}
          >
            <img
              src={no.foto}
              alt=''
              className={cx(
                'shadow-card mx-auto rounded-full border-3 border-white',
                i % 2 ? 'mt-4 size-68' : 'size-66',
                i === 2 && 'mt-4',
              )}
            />
            <div
              className={cx(
                'flex items-center justify-center gap-9',
                i === 0 && 'mt-4 gap-11',
                i === 1 && 'gap-8',
                i === 2 && 'mt-5',
              )}
            >
              {no.icone}
              <p>
                <span className='fs-14 text-navy block leading-19 font-semibold whitespace-nowrap'>
                  {no.nome}
                </span>
                <span
                  className={cx(
                    'fs-13 block leading-18 whitespace-nowrap',
                    papelNo[i],
                  )}
                >
                  {no.papel}
                </span>
              </p>
            </div>
          </div>
        ))}
        {relacoes.map((linhas, i) => (
          <p
            key={linhas[0]}
            className={cx(
              'fs-12.5 rd-16 absolute grid place-content-center text-center leading-17 font-medium whitespace-nowrap',
              estiloRelacao[i],
            )}
          >
            {linhas.map((l) => (
              <span
                key={l}
                className='block'
              >
                {l}{' '}
              </span>
            ))}
          </p>
        ))}
      </div>

      <CicloMovel
        centro={centro}
        nos={nos}
        relacoes={relacoes}
      />
    </>
  )
}
