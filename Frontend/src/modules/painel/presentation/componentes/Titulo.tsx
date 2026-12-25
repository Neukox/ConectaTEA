import type { ReactNode } from 'react'
import { cx } from '~/shared/lib/cx'
import { Selo, type Icone, type Tom } from '~/shared/ui'

export function Titulo({
  icone,
  tom,
  titulo,
  texto,
  acao,
  className,
  selo = 'size-57',
}: {
  icone: Icone
  tom: Tom
  titulo: string
  texto: string
  acao?: ReactNode
  className?: string
  selo?: string
}) {
  return (
    <div className={cx('flex items-center', className)}>
      <Selo
        icone={icone}
        tom={tom}
        className={selo}
        iconeClassName='size-[60%]'
      />
      <div className='ml-18 min-w-0'>
        <h2 className='fs-19.75 leading-25'>{titulo}</h2>
        <p className='fs-15 leading-24 max-lg:hidden'>{texto}</p>
      </div>
      {acao && <div className='ml-auto shrink-0'>{acao}</div>}
    </div>
  )
}
