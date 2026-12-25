import type { ReactNode } from 'react'
import { cx } from '~/shared/lib/cx'
import { useVisto } from '~/shared/lib/useVisto'

/** Seção de altura cheia da home ampliada: uma imagem de referência por quadro (1672 × 941). */
export function Quadro({
  id,
  fundo,
  className,
  children,
}: {
  id: string
  fundo: string
  className?: string
  children: ReactNode
}) {
  const { ref, visto } = useVisto<HTMLElement>()
  return (
    <section
      ref={ref}
      id={id}
      aria-labelledby={`${id}-titulo`}
      className='relative scroll-mt-72 overflow-hidden bg-[#f8fcff] bg-cover bg-center bg-no-repeat lg:h-941 lg:scroll-mt-0 lg:bg-[length:100%_100%]'
      style={{ backgroundImage: `url(${fundo})` }}
    >
      <div
        className={cx(
          '[&_li]:animate-surgir relative mx-auto h-full px-18 py-32 lg:w-1672 lg:py-0',
          !visto && 'espera',
          className,
        )}
      >
        {children}
      </div>
    </section>
  )
}
