import { ChevronRight, Link as LinkIcone } from 'lucide-react'
import { Capi } from '~/shared/capi/Capi'
import { rotas } from '~/shared/config/rotas'
import { BotaoLink, Linhas, Selo } from '~/shared/ui'

export function VincularOutra() {
  return (
    <section
      aria-labelledby='vincular-outra'
      className='cartao atraso-3 animate-surgir relative flex flex-wrap items-center gap-14 px-18 py-14 max-lg:hidden lg:h-94 lg:gap-0 lg:py-0'
    >
      <Selo
        tom='roxo'
        icone={LinkIcone}
        className='size-64'
        iconeClassName='size-38'
      />
      <div className='lg:ml-20'>
        <h2
          id='vincular-outra'
          className='fs-17.75 leading-24'
        >
          Vincular outra criança
        </h2>
        <p className='fs-14.5 leading-19.25'>
          <Linhas>
            {[
              'Possui mais de um filho em acompanhamento?',
              'Vincule outra criança ao ConectaTEA.',
            ]}
          </Linhas>
        </p>
      </div>
      <BotaoLink
        to={rotas.resp.vincular}
        variante='contorno'
        className='fs-15.25 rd-13 h-41 w-148 gap-9 font-medium lg:absolute lg:left-415'
      >
        Vincular criança
        <ChevronRight
          aria-hidden='true'
          className='size-18'
          strokeWidth={2.5}
        />
      </BotaoLink>
      <span className='absolute right-14 bottom-0 hidden h-116 overflow-hidden lg:block'>
        <Capi
          gesto='acenar'
          className='w-128'
        />
      </span>
    </section>
  )
}
