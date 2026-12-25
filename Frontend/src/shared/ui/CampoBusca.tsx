import { useId } from 'react'
import { cx } from '~/shared/lib/cx'
import type { Icone } from './tipos'

export function CampoBusca({
  rotulo,
  valor,
  aoMudar,
  placeholder,
  className,
  icone: Icon,
  inputClassName,
  iconeClassName = 'size-18 left-16',
}: {
  rotulo: string
  valor: string
  aoMudar: (valor: string) => void
  placeholder: string
  className?: string
  icone: Icone
  inputClassName?: string
  iconeClassName?: string
}) {
  const id = useId()
  return (
    <div className={cx('relative', className)}>
      <label
        htmlFor={id}
        className='sr-only'
      >
        {rotulo}
      </label>
      <Icon
        className={cx(
          'pointer-events-none absolute top-1/2 -translate-y-1/2 text-[#2b3190]',
          iconeClassName,
        )}
      />
      <input
        id={id}
        type='search'
        value={valor}
        onChange={(e) => aoMudar(e.target.value)}
        placeholder={placeholder}
        className={cx(
          'border-line text-ink hover:border-line-strong size-full border bg-white transition-colors',
          inputClassName,
        )}
      />
    </div>
  )
}
