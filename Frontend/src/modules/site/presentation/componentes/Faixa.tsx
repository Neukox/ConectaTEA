import type { ReactNode } from 'react'
import { cx } from '~/shared/lib/cx'
import { useVisto } from '~/shared/lib/useVisto'

export function Faixa({
  id,
  titulo,
  texto,
  className,
  children,
}: {
  id: string
  titulo: string
  texto: string
  className?: string
  children: ReactNode
}) {
  const { ref, visto } = useVisto<HTMLElement>()
  return (
    <section
      ref={ref}
      id={id}
      aria-labelledby={`${id}-titulo`}
      className={cx(
        'cartao rd-26 animate-surgir relative mt-18 scroll-mt-90 px-16 pt-18 pb-18 lg:mt-21 lg:scroll-mt-20 lg:px-24 lg:pb-0',
        !visto && 'espera',
        className,
      )}
    >
      <h2
        id={`${id}-titulo`}
        className='fs-24 lg:fs-37 leading-[1.2] font-extrabold lg:pl-8'
      >
        {titulo}
      </h2>
      <p className='fs-16 lg:fs-23.25 mt-4 leading-[1.4] lg:mt-1 lg:pl-8'>
        {texto}
      </p>
      {children}
    </section>
  )
}
