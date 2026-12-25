import { Search } from 'lucide-react'
import type { FormEvent } from 'react'
import { useLocation, useNavigate } from 'react-router'
import { cx } from '~/shared/lib/cx'
import { buscaDe } from '~/shared/config/rotas'
import type { Perfil } from '~/shared/domain/perfil'

export function Busca({
  perfil,
  placeholder,
  className,
}: {
  perfil: Perfil
  placeholder: string
  className: string
}) {
  const navegar = useNavigate()
  const { pathname, search } = useLocation()
  const pagina = buscaDe[perfil]
  const procurado =
    pathname === pagina ? (new URLSearchParams(search).get('q') ?? '') : ''
  function buscar(e: FormEvent<HTMLFormElement>) {
    e.preventDefault()
    const q = String(new FormData(e.currentTarget).get('q')).trim()
    if (q) navegar(`${pagina}?${new URLSearchParams({ q })}`)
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
        // Ao mudar de busca, o campo mostra a nova.
        key={procurado}
        name='q'
        type='search'
        defaultValue={procurado}
        aria-label='Buscar no ConectaTEA'
        placeholder={placeholder}
        className='fs-14.5 rd-13 border-line text-ink hover:border-line-strong size-full border bg-white/80 pr-12 pl-50 transition-colors'
      />
    </form>
  )
}
