import { Info } from 'lucide-react'
import type { ReactNode } from 'react'
import { cx } from '~/shared/lib/cx'

export const campoBase =
  'fs-14.75 rd-10 h-39 w-full border border-[#d5dff3] bg-white px-14 text-[#2c357f] read-only:cursor-default'

export function Campo({
  id,
  rotulo,
  className,
  children,
}: {
  id: string
  rotulo: string
  className?: string
  children: ReactNode
}) {
  return (
    <div className={className}>
      <label
        htmlFor={id}
        className='fs-14.25 mb-2 block leading-19 text-[#4d5a9f]'
      >
        {rotulo}
      </label>
      {children}
    </div>
  )
}

/** O e-mail identifica a conta, por isso só pode ser lido. */
export function CampoDeEmail({
  rotulo,
  email,
}: {
  rotulo: string
  email: string
}) {
  return (
    <Campo
      id='perfil-email'
      rotulo={rotulo}
      className='sm:col-span-2'
    >
      <span className='relative block'>
        <input
          id='perfil-email'
          type='email'
          readOnly
          title='O e-mail identifica a sua conta e não muda por aqui.'
          value={email}
          autoComplete='email'
          className={cx(campoBase, 'pr-40')}
        />
        <Info
          aria-hidden='true'
          className='text-primary absolute top-9 right-10 size-21'
        />
      </span>
    </Campo>
  )
}
