import { Check } from 'lucide-react'
import { cx } from '~/shared/lib/cx'
import { Etiqueta, type TomEtiqueta } from '~/shared/ui'
import type { Sessao, StatusSessao } from '../../domain/sessao'

const tomDoStatus: Record<StatusSessao, TomEtiqueta> = {
  'Em andamento': 'teal',
  Agendada: 'azul',
  'A registrar': 'ambar',
  Concluída: 'roxo',
  Faltou: 'ambar',
}

export function Situacao({
  sessao,
  curta = false,
  className,
}: {
  sessao: Sessao
  /** Usa "Agora" no lugar de "Em andamento", quando falta espaço. */
  curta?: boolean
  className?: string
}) {
  return (
    <Etiqueta
      key={sessao.status}
      tom={tomDoStatus[sessao.status]}
      className={cx('animate-surgir gap-8', className)}
    >
      {sessao.status === 'Em andamento' && (
        <span
          aria-hidden='true'
          className='relative size-9 rounded-full bg-[#0b8a7f]'
        >
          <span className='absolute inset-0 animate-ping rounded-full bg-[#0b8a7f]' />
        </span>
      )}
      {sessao.status === 'Concluída' && (
        <Check
          aria-hidden='true'
          className='size-15'
          strokeWidth={3}
        />
      )}
      {sessao.status === 'Em andamento' && curta ? 'Agora' : sessao.status}
    </Etiqueta>
  )
}
