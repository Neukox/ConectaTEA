import { ArrowRight } from 'lucide-react'
import type { ComponentProps, ReactNode } from 'react'
import { Link } from 'react-router'
import { cx } from '~/shared/lib/cx'

const estilo =
  'group fs-14 text-primary inline-flex items-center gap-8 rounded-md font-medium whitespace-nowrap hover:underline'

interface Conteudo {
  children: ReactNode
  /** Complemento lido por leitores de tela, ex.: "sessões". */
  contexto?: string
}

const ComSeta = ({ children, contexto }: Conteudo) => (
  <>
    {children}
    {contexto && <span className='sr-only'> {contexto}</span>}
    <ArrowRight
      aria-hidden='true'
      className='size-16 transition-transform group-hover:translate-x-3'
    />
  </>
)

/** "Ver todas →" no cabeçalho dos cartões. */
export const LinkSeta = ({
  to,
  className,
  ...conteudo
}: Conteudo & { to: string; className?: string }) => (
  <Link
    to={to}
    className={cx(estilo, className)}
  >
    <ComSeta {...conteudo} />
  </Link>
)

/** O mesmo, para o que abre na própria página. */
export const BotaoSeta = ({
  children,
  contexto,
  className,
  ...props
}: Conteudo & ComponentProps<'button'>) => (
  <button
    type='button'
    className={cx(estilo, className)}
    {...props}
  >
    <ComSeta contexto={contexto}>{children}</ComSeta>
  </button>
)
