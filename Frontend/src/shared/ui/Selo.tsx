import { cx } from '~/shared/lib/cx'
import type { Icone, Tom } from './tipos'

const fundoDoTom: Record<Tom, string> = {
  azul: 'bg-[#e0effe] text-primary',
  teal: 'bg-[#d9f7f2] text-[#07a396]',
  roxo: 'bg-[#ece4fd] text-[#8436f0]',
  ambar: 'bg-[#fff1d4] text-[#f8990c]',
  rosa: 'bg-[#ffdfe3] text-rose',
  marinho: 'bg-[#e7eaf8] text-[#2a2f86]',
  gelo: 'bg-[#e9f3ff] text-primary',
}

/** Ícone dentro de um círculo (ou quadrado) colorido. */
export function Selo({
  icone: Icon,
  tom = 'azul',
  className = 'size-50',
  iconeClassName = 'size-[58%]',
  quadrado = false,
  strokeWidth = 2.2,
}: {
  icone: Icone
  tom?: Tom
  className?: string
  iconeClassName?: string
  quadrado?: boolean
  strokeWidth?: number
}) {
  return (
    <span
      aria-hidden='true'
      className={cx(
        'inline-grid shrink-0 place-items-center',
        quadrado ? 'rd-12' : 'rounded-full',
        fundoDoTom[tom],
        className,
      )}
    >
      <Icon
        className={iconeClassName}
        strokeWidth={strokeWidth}
      />
    </span>
  )
}
