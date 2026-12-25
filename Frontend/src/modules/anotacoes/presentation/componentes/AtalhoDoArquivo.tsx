import { Archive, ChevronRight } from 'lucide-react'
import { Link } from 'react-router'
import { rotas } from '~/shared/config/rotas'
import { cx } from '~/shared/lib/cx'

/** Caminho para tudo o que a pessoa já escreveu. */
export const AtalhoDoArquivo = ({ className }: { className?: string }) => (
  <Link
    to={rotas.prof.arquivoDeAnotacoes}
    className={cx(
      'cartao rd-20 atraso-3 animate-surgir fs-16.5 text-navy hover:shadow-lift flex min-h-60 items-center gap-12 px-16 font-semibold transition-shadow',
      className,
    )}
  >
    <Archive
      aria-hidden='true'
      className='text-primary size-24 shrink-0'
    />
    Tudo o que eu escrevi
    <ChevronRight
      aria-hidden='true'
      className='text-primary ml-auto size-20'
    />
  </Link>
)
