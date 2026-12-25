import { FlaskConical } from 'lucide-react'
import { useSimulacao } from '~/shared/application/simulacao'
import { cx } from '~/shared/lib/cx'

/** Lembra, durante toda a visita, que nada ali é de uma pessoa real. */
export function SeloDeSimulacao({ className }: { className?: string }) {
  const { ativa } = useSimulacao()
  if (!ativa) return null
  return (
    <p
      className={cx(
        'fs-13.5 inline-flex h-28 w-fit items-center gap-7 rounded-full bg-[#10106b] px-12 font-semibold text-white',
        className,
      )}
    >
      <FlaskConical
        aria-hidden='true'
        className='size-15 text-[#8be8da]'
      />
      Simulação com dados fictícios
    </p>
  )
}
