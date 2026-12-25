import { ArrowRight, CirclePlay } from 'lucide-react'
import arte from '~/assets/art/hero.webp'
import fundo from '~/assets/bg/hero.webp'
import { rotas } from '~/shared/config/rotas'
import { SiteHeader } from '~/shared/layout/SiteHeader'
import { cx } from '~/shared/lib/cx'
import { BotaoLink, Linhas, Selo, type Icone, type Tom } from '~/shared/ui'
import { BarsIcon, GroupIcon, HeartIcon } from '~/shared/ui/icones'

const destaques: Array<{ icone: Icone; tom: Tom; texto: string[] }> = [
  { icone: GroupIcon, tom: 'gelo', texto: ['Comunicação', 'mais fácil'] },
  { icone: BarsIcon, tom: 'teal', texto: ['Acompanhamento', 'tangível'] },
  {
    icone: HeartIcon,
    tom: 'ambar',
    texto: ['Mais autonomia', 'e qualidade de vida'],
  },
]

export function Hero() {
  return (
    <div
      id='hero'
      className='relative overflow-x-clip bg-[#f8fcff] bg-cover bg-no-repeat lg:h-941 lg:bg-[length:100%_100%]'
      style={{ backgroundImage: `url(${fundo})` }}
    >
      <SiteHeader quadro='ampliada' />
      <section
        aria-labelledby='hero-titulo'
        className='relative mx-auto px-18 pt-28 pb-40 lg:w-1672 lg:px-76 lg:pt-61 lg:pb-0'
      >
        <img
          src={arte}
          alt=''
          className='esmaecer-direita esmaecer-inicio animate-surgir hidden lg:absolute lg:top-12 lg:left-725 lg:block lg:w-947 lg:max-w-none'
        />
        <div className='animate-surgir relative'>
          <p className='fs-16.5 lg:fs-21.5 text-primary-strong inline-flex min-h-36 items-center rounded-full bg-[#dff0ff] px-16 lg:h-43 lg:px-28'>
            Apoio hoje para um amanhã com mais possibilidades
          </p>
          <h1
            id='hero-titulo'
            className='fs-37 lg:fs-57 mt-16 leading-[1.12] font-extrabold tracking-[-0.022em] lg:mt-30 lg:leading-64 lg:whitespace-nowrap'
          >
            <span className='texto-degrade bg-[linear-gradient(90deg,#040470,#0a0a86)]'>
              Conectando
            </span>{' '}
            <span className='texto-degrade bg-[linear-gradient(90deg,#0a66ff,#0552f2)]'>
              cuidado,
            </span>
            <br />
            <span className='texto-degrade bg-[linear-gradient(90deg,#00a78c,#00b0b4)]'>
              evolução
            </span>{' '}
            e{' '}
            <span className='texto-degrade bg-[linear-gradient(90deg,#8a3df5,#b04cf0)]'>
              acolhimento
            </span>
            <br />
            <span className='lg:tracking-[-0.045em]'>
              no acompanhamento do TEA.
            </span>
          </h1>
          <p className='fs-18.5 lg:fs-24.5 mt-14 leading-[1.4] lg:mt-14 lg:leading-33.5'>
            <Linhas>
              {[
                'O ConectaTEA é uma plataforma que aproxima famílias',
                'e profissionais, organiza o acompanhamento de forma',
              ]}
            </Linhas>{' '}
            <span className='lg:tracking-[-0.047em] lg:whitespace-nowrap'>
              simples e fortalece o desenvolvimento de cada criança com TEA.
            </span>
          </p>
          <div className='mt-26 flex flex-wrap gap-14 lg:mt-30 lg:gap-20'>
            <BotaoLink
              to={rotas.registro}
              className='group fs-19 lg:fs-24 rd-22 h-60 w-full gap-19 !font-medium sm:w-auto sm:px-30 lg:h-76 lg:w-324 lg:px-0'
            >
              Começar agora
              <ArrowRight
                aria-hidden='true'
                className='size-31 transition-transform group-hover:translate-x-4'
              />
            </BotaoLink>
            <BotaoLink
              to={`${rotas.homeAmpliada}#como-funciona`}
              variante='contorno'
              className='fs-19 lg:fs-24 rd-22 h-60 w-full gap-15 !border-2 !border-[#3d8bff] !font-medium sm:w-auto sm:px-30 lg:h-76 lg:w-302 lg:px-0'
            >
              <CirclePlay
                aria-hidden='true'
                className='size-42'
                strokeWidth={1.7}
              />
              Como funciona
            </BotaoLink>
          </div>
          <ul className='mt-28 flex flex-wrap gap-14 lg:mt-43'>
            {destaques.map((d, i) => (
              <li
                key={d.texto[0]}
                className={cx(
                  'flex items-center gap-11 lg:pr-15',
                  i < 2 && 'lg:border-r lg:border-[#d6e4f8]',
                )}
              >
                <Selo
                  icone={d.icone}
                  tom={d.tom}
                  className='size-62'
                  iconeClassName='size-[62%]'
                />
                <p className='fs-17.75 text-ink leading-26 lg:tracking-[-0.025em]'>
                  <Linhas>{d.texto}</Linhas>
                </p>
              </li>
            ))}
          </ul>
        </div>
        <img
          src={arte}
          alt='Uma profissional, uma mãe e uma criança brincam com blocos coloridos ao lado do Capi, que diz: Com o ConectaTEA, cada passo importa!'
          className='mt-24 w-full lg:hidden'
        />
      </section>
    </div>
  )
}
