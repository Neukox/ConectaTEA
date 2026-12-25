import type { ReactNode } from 'react'
import { cx } from '~/shared/lib/cx'

const estiloEtiqueta = {
  azul: 'bg-[#e6f2ff] text-[#0056e0]',
  teal: 'bg-[#def8f2] text-teal-strong',
  roxo: 'bg-[#f1e9ff] text-purple-strong',
  ambar: 'bg-[#fff4dc] text-amber-strong',
} as const

export type TomEtiqueta = keyof typeof estiloEtiqueta

export function Etiqueta({
  tom = 'azul',
  ponto = false,
  className,
  children,
}: {
  tom?: TomEtiqueta
  ponto?: boolean
  className?: string
  children: ReactNode
}) {
  return (
    <span
      className={cx(
        'inline-flex items-center rounded-full font-medium whitespace-nowrap',
        estiloEtiqueta[tom],
        className,
      )}
    >
      {ponto && (
        <span
          aria-hidden='true'
          className='mr-9 size-12 shrink-0 rounded-full bg-current'
        />
      )}
      {children}
    </span>
  )
}
