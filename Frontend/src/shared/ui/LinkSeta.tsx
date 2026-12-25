import { ArrowRight } from 'lucide-react'
import type { ReactNode } from 'react'
import { Link } from 'react-router'
import { cx } from '~/shared/lib/cx'

/** "Ver todas →" no cabeçalho dos cartões. */
export function LinkSeta({
  to,
  children,
  contexto,
  className,
}: {
  to: string
  children: ReactNode
  /** Complemento lido por leitores de tela, ex.: "sessões". */
  contexto?: string
  className?: string
}) {
  return (
    <Link
      to={to}
      className={cx(
        'group fs-14 text-primary inline-flex items-center gap-8 rounded-md font-medium whitespace-nowrap hover:underline',
        className,
      )}
    >
      {children}
      {contexto && <span className='sr-only'> {contexto}</span>}
      <ArrowRight
        aria-hidden='true'
        className='size-16 transition-transform group-hover:translate-x-3'
      />
    </Link>
  )
}
