import { ChevronRight, Settings, UserRound } from 'lucide-react'
import { cx } from '~/shared/lib/cx'
import { Linhas, type Icone } from '~/shared/ui'
import { GroupIcon, HeartIcon } from '~/shared/ui/icones'
import { Faixa } from '../componentes/Faixa'

const passos: Array<{
  icone: Icone
  titulo: string
  texto: string[]
  numero: string
  anel: string
  x: string
}> = [
  {
    icone: UserRound,
    titulo: 'Crie sua conta',
    texto: ['Escolha o seu perfil', '(profissional ou responsável).'],
    numero: 'bg-[#9a74f3]',
    anel: 'border-[#9cc6fb] bg-[#eef6ff] text-primary',
    x: 'lg:left-30',
  },
  {
    icone: GroupIcon,
    titulo: 'Cadastre a criança',
    texto: [
      'Adicione as informações',
      'e convide os profissionais',
      'envolvidos.',
    ],
    numero: 'bg-[#5a94f5]',
    anel: 'border-[#8be3d3] bg-[#ecfbf8] text-[#0aa292]',
    x: 'lg:left-442',
  },
  {
    icone: Settings,
    titulo: 'Explore os recursos',
    texto: [
      'Organize sessões, registre',
      'anotações e acompanhe',
      'o progresso.',
    ],
    numero: 'bg-[#2fa796]',
    anel: 'border-[#9cc6fb] bg-[#eef6ff] text-primary',
    x: 'lg:left-823',
  },
  {
    icone: HeartIcon,
    titulo: 'Faça parte dessa jornada',
    texto: [
      'Mais colaboração, evolução',
      'e qualidade de vida para',
      'a criança e toda a família.',
    ],
    numero: 'bg-[#d18410]',
    anel: 'border-[#fbd78e] bg-[#fff8ea] text-[#ff9f1a]',
    x: 'lg:left-1228',
  },
]

/** Como funciona, em quatro passos. */
export function PassosDaHome() {
  return (
    <Faixa
      id='como-funciona'
      titulo='Como funciona'
      texto='Em poucos passos, você já está pronto para fazer parte do ConectaTEA.'
      className='lg:h-256'
    >
      <span
        aria-hidden='true'
        className='absolute top-32 right-48 hidden lg:block'
      >
        <svg
          viewBox='0 0 176 46'
          fill='none'
          strokeWidth='8'
          strokeLinecap='round'
          className='w-176'
        >
          <path
            d='M8 8 5 26'
            stroke='#c9d4fb'
          />
          <path
            d='M56 9 46 29'
            stroke='#4cb9e6'
          />
          <path
            d='M168 20 154 40'
            stroke='#ff9a8b'
          />
        </svg>
      </span>
      <ol className='mt-18 grid gap-16 sm:grid-cols-2 lg:mt-0 lg:block'>
        {passos.map((p, i) => (
          <li
            key={p.titulo}
            style={{ animationDelay: `${150 + i * 220}ms` }}
            className={cx(
              'animate-surgir flex items-center gap-12 lg:absolute lg:top-117 lg:items-start lg:gap-0',
              p.x,
            )}
          >
            {i > 0 && (
              <span
                aria-hidden='true'
                className='text-primary shadow-card mt-21 -ml-45 hidden size-31 place-items-center rounded-full bg-white lg:mr-14 lg:grid'
              >
                <ChevronRight
                  className='size-19'
                  strokeWidth={2.6}
                />
              </span>
            )}
            <span
              aria-hidden='true'
              className={cx(
                'fs-18 lg:fs-22 grid size-34 shrink-0 place-items-center rounded-full font-semibold text-white lg:mt-15 lg:size-44',
                p.numero,
              )}
            >
              {i + 1}
            </span>
            <span
              aria-hidden='true'
              className='animate-crescer mt-36 hidden w-19 origin-left border-t-2 border-dotted border-[#a9c6f4] lg:block'
            />
            <span
              aria-hidden='true'
              className={cx(
                'grid size-56 shrink-0 place-items-center rounded-full border-2 lg:size-72',
                p.anel,
              )}
            >
              <p.icone
                className='size-32 lg:size-43'
                strokeWidth={2.3}
              />
            </span>
            <div className='lg:mt-11 lg:ml-14'>
              <h3 className='fs-17.5 lg:fs-18 leading-23 lg:leading-30 lg:tracking-[-0.035em] lg:whitespace-nowrap'>
                {p.titulo}
              </h3>
              <p className='fs-15.5 lg:fs-16.5 leading-20 lg:leading-22 lg:tracking-[-0.025em]'>
                <Linhas>{p.texto}</Linhas>
              </p>
            </div>
          </li>
        ))}
      </ol>
    </Faixa>
  )
}
