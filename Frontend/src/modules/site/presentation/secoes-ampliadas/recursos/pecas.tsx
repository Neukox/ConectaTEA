import { ChevronRight, Heart } from 'lucide-react'
import type { ReactNode } from 'react'
import { Link } from 'react-router'
import { cx } from '~/shared/lib/cx'
import { Linhas, Selo, type Icone, type Tom } from '~/shared/ui'

export function Cabecalho({
  icone,
  tom,
  titulo,
  texto,
  className,
  tituloClassName,
  seloClassName = 'size-82',
  textoClassName = 'fs-20.5 leading-24.5',
}: {
  icone: Icone
  tom: Tom
  titulo: string
  texto: string[]
  className?: string
  tituloClassName?: string
  seloClassName?: string
  textoClassName?: string
}) {
  return (
    <div className={cx('flex items-start gap-20', className)}>
      <Selo
        icone={icone}
        tom={tom}
        className={seloClassName}
        iconeClassName='size-[60%]'
      />
      <div>
        <h3
          className={cx(
            'fs-24 lg:fs-31 mt-6 leading-36 font-extrabold tracking-[-0.03em] lg:mt-10',
            tituloClassName,
          )}
        >
          {titulo}
        </h3>
        <p className={cx('mt-5', textoClassName)}>
          <Linhas>{texto}</Linhas>
        </p>
      </div>
    </div>
  )
}

export function Cartao({
  estilo,
  children,
}: {
  estilo: string
  children: ReactNode
}) {
  return (
    <li
      className={cx(
        'rd-28 shadow-card relative min-w-0 overflow-hidden border-2 border-white p-14 lg:p-0',
        estilo,
      )}
    >
      {children}
    </li>
  )
}

export function LinkMini({
  to,
  children,
}: {
  to: string
  children: ReactNode
}) {
  return (
    <Link
      to={to}
      className='fs-16 text-primary inline-flex min-h-26 items-center gap-4 rounded-md tracking-[-0.02em] hover:underline'
    >
      {children}
    </Link>
  )
}

export function CabecalhoMini({
  titulo,
  to,
  acao,
}: {
  titulo: string
  to: string
  acao: string
}) {
  return (
    <div className='flex min-h-26 items-center justify-between lg:px-5'>
      <h4 className='fs-13.5 text-navy font-semibold whitespace-nowrap lg:tracking-[-0.045em]'>
        {titulo}
      </h4>
      <Link
        to={to}
        className='fs-12.75 text-primary py-4 whitespace-nowrap hover:underline lg:tracking-[-0.03em]'
      >
        {acao}
        <span className='sr-only'>: {titulo}</span>
      </Link>
    </div>
  )
}

export function Seta({ className }: { className?: string }) {
  return (
    <ChevronRight
      aria-hidden='true'
      strokeWidth={2.4}
      className={cx(
        'text-primary ml-auto size-20 shrink-0 transition-transform group-hover:translate-x-2',
        className,
      )}
    />
  )
}

export function Coracao({ className }: { className: string }) {
  return (
    <Heart
      aria-hidden='true'
      fill='currentColor'
      strokeWidth={0}
      className={cx(
        'absolute hidden h-auto max-w-none rotate-[-8deg] lg:block',
        className,
      )}
    />
  )
}
