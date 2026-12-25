import { ChevronDown, CircleHelp } from 'lucide-react'
import { useState, type ReactNode } from 'react'
import { cx } from '~/shared/lib/cx'

/** Texto de apoio: sempre à vista no computador, sob demanda no celular e no tablet. */
export function Explicacao({
  titulo,
  className,
  children,
}: {
  titulo: string
  className?: string
  children: ReactNode
}) {
  const [aberta, setAberta] = useState(false)
  return (
    <div className='min-w-0'>
      <button
        type='button'
        aria-expanded={aberta}
        onClick={() => setAberta((v) => !v)}
        className='rd-16 fs-16 border-line text-navy flex min-h-52 w-full items-center gap-10 border bg-white px-14 text-left font-semibold lg:hidden'
      >
        <CircleHelp
          aria-hidden='true'
          className='text-primary size-22 shrink-0'
        />
        {titulo}
        <ChevronDown
          aria-hidden='true'
          className={cx(
            'text-primary ml-auto size-20 transition-transform',
            aberta && 'rotate-180',
          )}
        />
      </button>
      <div
        className={cx(
          aberta ? 'max-lg:animate-surgir max-lg:mt-10' : 'max-lg:hidden',
          className,
        )}
      >
        {children}
      </div>
    </div>
  )
}
