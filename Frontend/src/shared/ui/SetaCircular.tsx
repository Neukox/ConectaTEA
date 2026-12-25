import { ChevronRight } from 'lucide-react'
import { cx } from '~/shared/lib/cx'

/** Seta circular que indica "abrir"; decorativa quando a linha inteira é clicável. */
export function SetaCircular({
  className = 'size-32',
}: {
  className?: string
}) {
  return (
    <span
      aria-hidden='true'
      className={cx(
        'text-primary shadow-card group-hover:bg-primary inline-grid shrink-0 place-items-center rounded-full border border-[#edf3fd] bg-white transition-colors group-hover:text-white',
        className,
      )}
    >
      <ChevronRight
        className='size-[52%]'
        strokeWidth={2.6}
      />
    </span>
  )
}
