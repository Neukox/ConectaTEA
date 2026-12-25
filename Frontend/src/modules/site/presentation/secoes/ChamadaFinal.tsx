import { ArrowRight } from 'lucide-react'
import arteCta from '~/assets/art/home-cta.webp'
import { rotas } from '~/shared/config/rotas'
import { BotaoLink, Linhas } from '~/shared/ui'

/** Convite para criar a conta. */
export function ChamadaFinal() {
  return (
    <section
      aria-labelledby='titulo-cta'
      className='rd-26 shadow-card relative mt-19 border-2 border-white bg-[linear-gradient(100deg,#e7effe,#daf2fe_60%,#d3f5fd)] px-20 pb-28 lg:h-195 lg:p-0'
    >
      <img
        src={arteCta}
        alt=''
        className='mx-auto w-220 lg:absolute lg:-top-16 lg:left-3 lg:w-355'
      />
      <div className='mt-14 lg:mt-0 lg:pt-17 lg:pl-384'>
        <h2
          id='titulo-cta'
          className='fs-25 lg:fs-36 leading-[1.14] font-extrabold'
        >
          <Linhas>{['Vamos juntos construir', 'mais possibilidades?']}</Linhas>
        </h2>
        <p className='fs-16.5 lg:fs-22 mt-8 leading-[1.38] lg:mt-10'>
          <Linhas>
            {[
              'Faça parte do ConectaTEA e descubra como a tecnologia pode',
              'aproximar pessoas, potencializar o desenvolvimento e transformar vidas.',
            ]}
          </Linhas>
        </p>
      </div>
      <div className='mt-20 text-center lg:absolute lg:top-46 lg:right-57 lg:mt-0'>
        <BotaoLink
          to={rotas.registro}
          className='fs-20 lg:fs-22 rd-17 group h-62 w-full gap-19 !font-medium lg:h-69 lg:w-356'
        >
          Criar minha conta
          <ArrowRight
            aria-hidden='true'
            className='size-26 transition-transform group-hover:translate-x-4'
          />
        </BotaoLink>
        <p className='fs-18 mt-15 leading-26'>
          É rápido, seguro e gratuito para começar.
        </p>
      </div>
    </section>
  )
}
