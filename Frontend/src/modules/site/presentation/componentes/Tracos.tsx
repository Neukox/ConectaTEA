import { cx } from '~/shared/lib/cx'

/** Tracinhos desenhados à mão que dão leveza aos cartões. Cada traço é [x1, y1, x2, y2]. */
export function Tracos({
  viewBox,
  tracos,
  className,
  espessura = 8,
}: {
  viewBox: string
  tracos: Array<[number, number, number, number]>
  className?: string
  espessura?: number
}) {
  return (
    <svg
      aria-hidden='true'
      viewBox={viewBox}
      fill='none'
      stroke='currentColor'
      strokeWidth={espessura}
      strokeLinecap='round'
      className={cx('pointer-events-none', className)}
    >
      {tracos.map(([x1, y1, x2, y2]) => (
        <path
          key={`${x1}-${y1}`}
          d={`M${x1} ${y1} ${x2} ${y2}`}
        />
      ))}
    </svg>
  )
}
