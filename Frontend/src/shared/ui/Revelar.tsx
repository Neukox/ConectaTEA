import type { HTMLAttributes } from 'react'
import { cx } from '~/shared/lib/cx'
import { useVisto } from '~/shared/lib/useVisto'

/** Entrada suave de um trecho da página quando a pessoa chega até ele. */
export function Revelar({
  className,
  ...props
}: HTMLAttributes<HTMLDivElement>) {
  const { ref, visto } = useVisto<HTMLDivElement>()
  return (
    <div
      ref={ref}
      className={cx('animate-surgir', !visto && 'espera', className)}
      {...props}
    />
  )
}
