import { ChevronRight } from 'lucide-react'
import { BotaoLink } from '~/shared/ui'

export function VerTodas({
  para,
  contexto,
}: {
  para: string
  contexto: string
}) {
  return (
    <BotaoLink
      to={para}
      variante='contorno'
      className='fs-15.25 rd-13 h-41 w-110 gap-7 border-[#cfe0fb] font-medium'
    >
      Ver todas<span className='sr-only'> {contexto}</span>
      <ChevronRight
        aria-hidden='true'
        className='size-18'
        strokeWidth={2.5}
      />
    </BotaoLink>
  )
}
