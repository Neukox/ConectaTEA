import { ChevronRight, Mail } from 'lucide-react'
import brilhos from '~/assets/decor/brilhos-prof.webp'
import { Capi } from '~/shared/capi/Capi'
import { cx } from '~/shared/lib/cx'
import { Botao, Linhas } from '~/shared/ui'
import { useEmBreve } from '~/shared/ui/useEmBreve'

export function PrecisaDeAjuda({ className }: { className?: string }) {
  const emBreve = useEmBreve()
  return (
    <section
      aria-labelledby='precisa-de-ajuda'
      className={cx(
        'rd-18 atraso-5 animate-surgir shadow-card relative overflow-hidden bg-[linear-gradient(120deg,#dbeeff,#e3f2ff)] p-18 lg:h-178 lg:p-0',
        className,
      )}
    >
      <Capi
        gesto='acenar'
        className='absolute bottom-2 left-8 hidden w-150 sm:block'
      />
      <img
        src={brilhos}
        alt=''
        className='absolute top-10 left-150 hidden w-34 sm:block'
      />
      <div className='sm:ml-190 lg:absolute lg:top-9 lg:left-210 lg:ml-0'>
        <h2
          id='precisa-de-ajuda'
          className='fs-17.75 leading-26'
        >
          Precisa de ajuda?
        </h2>
        <p className='fs-14 mt-4 leading-18 text-[#4a62a8]'>
          <Linhas>
            {[
              'O Capi está aqui para te apoiar!',
              'Se tiver qualquer dúvida sobre',
              'as configurações da sua conta,',
              'nossa equipe está à disposição.',
            ]}
          </Linhas>
        </p>
        <Botao
          variante='contorno'
          className='fs-15.25 rd-12 mt-10 h-43 w-216 gap-12 border-[#c9dcfb]'
          onClick={emBreve('Fale com o suporte')}
        >
          <Mail
            aria-hidden='true'
            className='size-20'
          />
          Fale com o suporte
          <ChevronRight
            aria-hidden='true'
            className='size-17'
            strokeWidth={2.5}
          />
        </Botao>
      </div>
    </section>
  )
}
