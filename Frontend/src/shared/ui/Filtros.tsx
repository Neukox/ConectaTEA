import { SlidersHorizontal } from 'lucide-react'
import { useState, type ReactNode } from 'react'
import { cx } from '~/shared/lib/cx'

/**
 * Filtros extras: atrás de um botão no celular, sempre abertos no computador.
 * `ativos` avisa quantos estão valendo mesmo quando estão fechados.
 */
export function FiltrosExtras({
  ativos,
  className,
  children,
}: {
  ativos: number
  className?: string
  children: ReactNode
}) {
  const [aberto, setAberto] = useState(false)
  return (
    <>
      <button
        type='button'
        aria-expanded={aberto}
        onClick={() => setAberto((v) => !v)}
        className={cx(
          'rd-14 fs-16 flex h-50 shrink-0 items-center gap-9 border px-14 font-medium transition-colors lg:hidden',
          aberto || ativos
            ? 'text-primary-strong border-[#8dbbff] bg-[#e6f1ff]'
            : 'border-line text-ink bg-white',
        )}
      >
        <SlidersHorizontal
          aria-hidden='true'
          className='size-20'
        />
        Filtrar
        {ativos > 0 && (
          <span className='fs-13 animate-confirmar bg-primary grid size-22 place-items-center rounded-full font-bold text-white'>
            {ativos}
          </span>
        )}
      </button>
      <div
        className={cx('contents', !aberto && 'max-lg:hidden', className)}
        data-filtros-extras=''
      >
        {children}
      </div>
    </>
  )
}
