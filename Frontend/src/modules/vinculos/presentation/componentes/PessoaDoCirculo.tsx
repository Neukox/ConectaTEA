import type { ReactNode } from 'react'
import { Avatar } from '~/shared/ui'

/** Uma pessoa por linha, com as ações que cabem a quem está vendo. */
export function PessoaDoCirculo({
  nome,
  detalhe,
  foto,
  children,
}: {
  nome: string
  detalhe: string
  foto: string
  children?: ReactNode
}) {
  return (
    <li className='rd-16 border-line flex flex-wrap items-center gap-x-13 gap-y-8 border p-10'>
      <Avatar
        src={foto}
        className='size-50'
      />
      <div className='min-w-0 flex-1'>
        <p className='fs-16.5 text-navy leading-21 font-semibold break-words'>
          {nome}
        </p>
        <p className='fs-15 leading-20'>{detalhe}</p>
      </div>
      {children && <div className='flex flex-wrap gap-8'>{children}</div>}
    </li>
  )
}
