import { ChevronDown } from 'lucide-react'
import type { SelectHTMLAttributes } from 'react'
import { cx } from '~/shared/lib/cx'

export function Seletor({
  rotulo,
  className,
  selectClassName,
  children,
  ...props
}: SelectHTMLAttributes<HTMLSelectElement> & {
  /** Nome acessível do campo. */
  rotulo: string
  selectClassName?: string
}) {
  return (
    <span className={cx('relative inline-flex', className)}>
      <select
        aria-label={rotulo}
        className={cx(
          'border-line text-ink hover:border-line-strong size-full appearance-none truncate border bg-white pr-34 transition-colors',
          selectClassName,
        )}
        {...props}
      >
        {children}
      </select>
      <ChevronDown
        aria-hidden='true'
        strokeWidth={2.6}
        className='text-primary pointer-events-none absolute top-1/2 right-12 size-17 -translate-y-1/2'
      />
    </span>
  )
}
