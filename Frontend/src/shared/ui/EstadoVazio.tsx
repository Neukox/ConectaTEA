import type { ReactNode } from 'react'

export function EstadoVazio({ children }: { children: ReactNode }) {
  return (
    <p
      role='status'
      className='fs-16 text-body py-48 text-center'
    >
      {children}
    </p>
  )
}
