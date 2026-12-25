import { ArrowRight, CirclePlay } from 'lucide-react'
import arteHero from '~/assets/art/hero-home.webp'
import { rotas } from '~/shared/config/rotas'
import { cx } from '~/shared/lib/cx'
import { useParalaxe } from '~/shared/lib/useParalaxe'
import { BotaoLink, Linhas, Selo, type Icone, type Tom } from '~/shared/ui'
import { BarsSolidIcon, GroupIcon, HeartIcon } from '~/shared/ui/icones'

const destaques: Array<{ icone: Icone; tom: Tom; texto: string[] }> = [
  { icone: GroupIcon, tom: 'azul', texto: ['Comunicação', 'mais fácil'] },
  { icone: BarsSolidIcon, tom: 'teal', texto: ['Acompanhamento', 'integrado'] },
  {
    icone: HeartIcon,
    tom: 'ambar',
    texto: ['Mais autonomia', 'e qualidade de vida'],
  },
]

/** Primeira dobra: a proposta do ConectaTEA e os caminhos para começar. */
export function Heroi() {
  const arte = useParalaxe<HTMLImageElement>()
  return (
    <section
      aria-labelledby='titulo-home'
      className='relative pt-18 lg:h-663 lg:pt-56'
    >
      <img
        ref={arte}
        src={arteHero}
        alt='Uma profissional, uma mãe e uma criança brincam com blocos coloridos ao lado do Capi, que diz: Com o ConectaTEA, cada passo importa! Ao fundo, o painel de acompanhamento.'
        className='esmaecer-direita esmaecer-inicio animate-surgir hidden lg:absolute lg:top-15 lg:left-644 lg:block lg:w-983 lg:max-w-none'
      />
      <div className='animate-surgir relative lg:pl-42'>
        <p className='fs-16.5 lg:fs-17.75 text-primary-strong inline-flex min-h-34 items-center rounded-full bg-[#e2efff] px-14'>
          Apoio hoje para um amanhã com mais possibilidades
        </p>
        <h1
          id='titulo-home'
          className='fs-32 lg:fs-50.5 mt-10 leading-[1.12] font-extrabold tracking-[-0.022em] lg:mt-13 lg:leading-56 lg:whitespace-nowrap'
        >
          Conectando <span className='text-primary'>cuidado</span>,
          <br />
          <span className='text-[#00a99e]'>evolução</span> e{' '}
          <span className='text-[#a24af0]'>acolhimento</span>
          <br />
          no acompanhamento do TEA.
        </h1>
        <p className='fs-17 lg:fs-23 mt-10 leading-[1.4] lg:mt-10 lg:leading-30'>
          <Linhas>
            {[
              'O ConectaTEA é uma plataforma que aproxima famílias',
              'e profissionais, organiza o acompanhamento e fortalece',
              'o desenvolvimento de cada criança com TEA.',
            ]}
          </Linhas>
        </p>
        <div className='mt-18 flex flex-wrap gap-10 lg:mt-28 lg:gap-22'>
          <BotaoLink
            to={rotas.registro}
            className='fs-19 lg:fs-21.5 rd-18 group h-56 w-full gap-19 !font-medium sm:w-auto sm:px-30 lg:h-73 lg:w-283 lg:px-0'
          >
            Começar agora
            <ArrowRight
              aria-hidden='true'
              className='size-25 transition-transform group-hover:translate-x-4'
            />
          </BotaoLink>
          <BotaoLink
            to={`${rotas.home}#como-funciona`}
            variante='contorno'
            className='fs-19 lg:fs-21 rd-18 h-54 w-full gap-13 !border-2 !border-[#9cc2fa] !font-medium sm:w-auto sm:px-30 lg:h-73 lg:w-273 lg:px-0'
          >
            <CirclePlay
              aria-hidden='true'
              className='size-34'
              strokeWidth={1.7}
            />
            Como funciona
          </BotaoLink>
        </div>
        <ul className='mt-26 hidden flex-wrap gap-x-14 gap-y-14 lg:mt-43 lg:flex'>
          {destaques.map((d, i) => (
            <li
              key={d.texto[0]}
              className={cx(
                'flex items-center gap-10 lg:pr-12',
                i < 2 && 'lg:border-r lg:border-[#dce7f8]',
              )}
            >
              <Selo
                icone={d.icone}
                tom={d.tom}
                className='size-53'
              />
              <p className='fs-16.25 text-ink leading-23 lg:tracking-[-0.025em]'>
                <Linhas>{d.texto}</Linhas>
              </p>
            </li>
          ))}
        </ul>
      </div>
      <img
        src={arteHero}
        alt=''
        className='atraso-2 animate-surgir mx-auto mt-16 w-full max-w-640 lg:hidden'
      />
    </section>
  )
}
