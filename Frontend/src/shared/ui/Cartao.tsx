import type { HTMLAttributes } from 'react'
import { cx } from '~/shared/lib/cx'
import { useVisto } from '~/shared/lib/useVisto'

/** Superfície branca das telas. As animações de dentro começam quando ela aparece. */
export function Cartao({ className, ...props }: HTMLAttributes<HTMLElement>) {
  const { ref, visto } = useVisto<HTMLElement>()
  return (
    <section
      ref={ref}
      className={cx('cartao min-w-0', !visto && 'espera', className)}
      {...props}
    />
  )
}
