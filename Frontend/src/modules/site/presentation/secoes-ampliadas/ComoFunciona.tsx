import type { ReactNode } from 'react'
import fundo from '~/assets/bg/como-funciona.webp'
import { cx } from '~/shared/lib/cx'
import { Linhas, type Icone } from '~/shared/ui'
import {
  ContaNovaIcon,
  DocIcon,
  FamiliaIcon,
  HeartIcon,
} from '~/shared/ui/icones'
import { Tracos } from '../componentes/Tracos'
import { Quadro } from './Quadro'

const passos: Array<{
  icone: Icone
  titulo: string
  texto: string[]
  numero: string
  disco: string
  x: string
  tracos?: Array<[number, number, number, number]>
}> = [
  {
    icone: ContaNovaIcon,
    titulo: 'Crie sua conta',
    texto: [
      'É rápido e simples!',
      'Faça seu cadastro para',
      'acessar a plataforma.',
    ],
    numero: 'bg-[#9a74f3]',
    disco: 'bg-[#f0edfe] text-primary',
    x: 'lg:left-61',
  },
  {
    icone: FamiliaIcon,
    titulo: 'Cadastre a criança',
    texto: [
      'Adicione as informações',
      'e, se preferir, vincule a',
      'criança ao seu perfil.',
    ],
    numero: 'bg-[#5a94f5]',
    disco: 'bg-[#e0faf4] text-[#09a994]',
    x: 'lg:left-464',
    tracos: [
      [63, 34, 69, 46],
      [97, 28, 94, 42],
      [129, 43, 120, 54],
    ],
  },
  {
    icone: DocIcon,
    titulo: 'Explore os recursos',
    texto: [
      'Descubra conteúdos,',
      'ferramentas e orientações',
      'pensados para cada etapa',
      'do desenvolvimento.',
    ],
    numero: 'bg-[#2fa796]',
    disco: 'bg-[#e4f1ff] text-primary',
    x: 'lg:left-866',
    tracos: [
      [60, 33, 66, 45],
      [97, 27, 95, 41],
      [130, 40, 121, 51],
    ],
  },
  {
    icone: HeartIcon,
    titulo: 'Faça parte dessa jornada',
    texto: [
      'Acompanhe o progresso,',
      'interaja com profissionais',
      'e outras famílias, e conte',
      'sempre com o nosso apoio.',
    ],
    numero: 'bg-[#d18410]',
    disco: 'bg-[#fff4e0] text-[#ffa51f]',
    x: 'lg:left-1277',
    tracos: [
      [57, 49, 64, 61],
      [94, 38, 94, 52],
      [131, 50, 123, 60],
    ],
  },
]

function Seta({ className }: { className: string }): ReactNode {
  return (
    <svg
      aria-hidden='true'
      viewBox='0 0 124 44'
      fill='none'
      stroke='#6f9ff7'
      strokeWidth='4.5'
      strokeLinecap='round'
      strokeLinejoin='round'
      className={cx('absolute top-395 hidden w-124 lg:block', className)}
    >
      <path
        d='M4 17C30 1 74-2 113 34'
        strokeDasharray='11 10'
      />
      <path d='M119 18v20l-19-2' />
    </svg>
  )
}

export function ComoFunciona() {
  return (
    <Quadro
      id='como-funciona'
      fundo={fundo}
      className='lg:px-0 lg:pt-128'
    >
      <h2
        id='como-funciona-titulo'
        className='fs-36 lg:fs-83.5 leading-[1.12] font-extrabold tracking-[-0.022em] lg:pl-91 lg:leading-102'
      >
        Como funciona
      </h2>
      <p className='fs-18.5 lg:fs-34.5 mt-10 leading-[1.35] lg:-mt-5 lg:pl-92'>
        Em poucos passos, você já está pronto para fazer parte do ConectaTEA.
      </p>
      <Seta className='left-363' />
      <Seta className='left-766' />
      <Seta className='left-1166' />
      <ol className='mt-36 grid gap-36 sm:grid-cols-2 lg:mt-0 lg:block'>
        {passos.map((p, i) => (
          <li
            key={p.titulo}
            className={cx(
              'group animate-surgir relative mx-auto w-full max-w-360 text-center lg:absolute lg:top-326 lg:w-360',
              p.x,
              ['', 'atraso-1', 'atraso-2', 'atraso-3'][i],
            )}
          >
            <span className='relative inline-block lg:left-7'>
              <span
                aria-hidden='true'
                className={cx(
                  'fs-26 lg:fs-42 absolute -top-4 -left-36 grid size-50 place-items-center rounded-full font-bold text-white lg:top-12 lg:-left-62 lg:size-69',
                  p.numero,
                )}
              >
                {i + 1}
              </span>
              <span
                aria-hidden='true'
                className={cx(
                  'relative grid size-150 place-items-center rounded-full transition-transform duration-300 group-hover:scale-104 lg:size-186',
                  p.disco,
                )}
              >
                {p.tracos && (
                  <Tracos
                    viewBox='0 0 186 186'
                    tracos={p.tracos}
                    espessura={7}
                    className='absolute inset-0 size-full opacity-80'
                  />
                )}
                <p.icone
                  className={cx(
                    'size-[58%]',
                    p.tracos && 'mt-[17%] !size-[50%]',
                  )}
                  strokeWidth={2.2}
                />
              </span>
            </span>
            <h3 className='fs-24 lg:fs-32 mt-12 leading-[1.2] font-extrabold tracking-[-0.03em] lg:mt-18 lg:-ml-4 lg:leading-40 lg:whitespace-nowrap'>
              {p.titulo}
            </h3>
            <p className='fs-18.5 lg:fs-28 mt-8 leading-[1.35] lg:mt-9 lg:-ml-4 lg:leading-34.5'>
              <Linhas>{p.texto}</Linhas>
            </p>
          </li>
        ))}
      </ol>
    </Quadro>
  )
}
