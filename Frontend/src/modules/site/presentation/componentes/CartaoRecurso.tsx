import type { ReactNode } from 'react'
import { Link } from 'react-router'
import { cx } from '~/shared/lib/cx'
import { Linhas, Selo, type Icone, type Tom } from '~/shared/ui'

export function CartaoRecurso({
  icone,
  tom,
  titulo,
  texto,
  estilo,
  para,
  ordem,
  children,
}: {
  icone: Icone
  tom: Tom
  titulo: string
  texto: string[]
  estilo: string
  /** Posição na fila, para os cartões entrarem um depois do outro. */
  ordem: number
  para: string
  children: ReactNode
}) {
  return (
    <li
      className={cx(
        'rd-18 eleva animate-surgir px-11 pt-8 pb-12 max-lg:w-290 lg:h-368 lg:pt-16',
        estilo,
      )}
      style={{ animationDelay: `${ordem * 90}ms` }}
    >
      <div className='flex gap-16 lg:h-134 lg:pl-4'>
        <Selo
          icone={icone}
          tom={tom}
          className='size-68'
          iconeClassName='size-[62%]'
        />
        <div className='min-w-0'>
          <h3 className='fs-21.75 mt-14 leading-32'>
            <Link
              to={para}
              className='hover:text-primary'
            >
              {titulo}
            </Link>
          </h3>
          <p className='fs-16 mt-10 leading-20.75 lg:tracking-[-0.035em]'>
            <Linhas>{texto}</Linhas>
          </p>
        </div>
      </div>
      <div
        className='rd-14 mt-16 lg:mt-0'
        aria-hidden='true'
      >
        {children}
      </div>
    </li>
  )
}
