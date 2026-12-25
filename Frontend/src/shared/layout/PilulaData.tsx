import { CalendarDays } from 'lucide-react'
import type { ReactNode } from 'react'
import { cx } from '~/shared/lib/cx'

/** Data ou período em destaque no topo das páginas. */
export function PilulaData({
  children,
  className,
}: {
  children: ReactNode
  className?: string
}) {
  return (
    <p
      className={cx(
        'fs-15.5 rd-14 lg:shadow-card flex items-center whitespace-nowrap text-[#1b258f] lg:h-50 lg:border lg:border-white lg:bg-white/85 lg:px-20',
        className,
      )}
    >
      <CalendarDays
        aria-hidden='true'
        className='mr-8 size-19 lg:mr-12 lg:size-22'
      />
      {children}
    </p>
  )
}
