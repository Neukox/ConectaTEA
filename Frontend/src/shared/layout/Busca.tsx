import { Search } from 'lucide-react'
import type { FormEvent } from 'react'
import { cx } from '~/shared/lib/cx'
import { useAviso } from '~/shared/ui/useAviso'

export function Busca({
  placeholder,
  className,
}: {
  placeholder: string
  className: string
}) {
  const avisar = useAviso()
  function buscar(e: FormEvent<HTMLFormElement>) {
    e.preventDefault()
    avisar('A busca geral chega na próxima etapa.')
  }
  return (
    <form
      role='search'
      onSubmit={buscar}
      className={cx('relative', className)}
    >
      <Search
        aria-hidden='true'
        className='pointer-events-none absolute top-1/2 left-16 size-19 -translate-y-1/2 text-[#2b3190]'
      />
      <input
        type='search'
        aria-label='Buscar no ConectaTEA'
        placeholder={placeholder}
        className='fs-14.5 rd-13 border-line text-ink hover:border-line-strong size-full border bg-white/80 pr-12 pl-50 transition-colors'
      />
    </form>
  )
}
