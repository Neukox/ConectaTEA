import type { ReactNode } from 'react'
import { cx } from '~/shared/lib/cx'
import { useTitulo } from '~/shared/lib/useTitulo'

/** Título e subtítulo padrão das áreas logadas. */
export function CabecalhoPagina({
  titulo,
  subtitulo,
  className,
  tituloClassName = 'fs-39.75',
  subtituloClassName = 'fs-21.25',
}: {
  titulo: string
  subtitulo: ReactNode
  className?: string
  tituloClassName?: string
  subtituloClassName?: string
}) {
  useTitulo(titulo)
  return (
    <div className={cx('animate-surgir pt-14 pb-10 lg:pb-0', className)}>
      <h1
        className={cx(
          'titulo-pagina leading-[1.18] font-extrabold tracking-[-0.022em]',
          tituloClassName,
        )}
      >
        {titulo}
      </h1>
      <p
        className={cx(
          'subtitulo-pagina mt-1 leading-[1.35]',
          subtituloClassName,
        )}
      >
        {subtitulo}
      </p>
    </div>
  )
}

/** Título de cartão com selo de ícone à esquerda e ação opcional à direita. */
export function TituloCartao({
  selo,
  titulo,
  acao,
  className,
  tituloClassName = 'fs-18.5',
}: {
  selo: ReactNode
  titulo: string
  acao?: ReactNode
  className?: string
  tituloClassName?: string
}) {
  return (
    <div className={cx('flex items-center gap-14', className)}>
      {selo}
      <h2 className={cx('min-w-0 leading-[1.25]', tituloClassName)}>
        {titulo}
      </h2>
      {acao && <div className='ml-auto shrink-0'>{acao}</div>}
    </div>
  )
}
