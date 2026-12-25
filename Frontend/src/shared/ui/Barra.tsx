import { cx } from '~/shared/lib/cx'

export function Barra({
  valor,
  rotulo,
  cor = 'bg-[#18a99b]',
  className = 'h-13',
}: {
  valor: number
  rotulo: string
  cor?: string
  className?: string
}) {
  return (
    <span
      role='progressbar'
      aria-label={rotulo}
      aria-valuenow={valor}
      aria-valuemin={0}
      aria-valuemax={100}
      className={cx(
        'block w-full overflow-hidden rounded-full bg-[#e3e9f7]',
        className,
      )}
    >
      <span
        className={cx(
          'animate-crescer block h-full origin-left rounded-full transition-[width] duration-700 ease-out',
          cor,
        )}
        style={{ width: `${valor}%` }}
      />
    </span>
  )
}
