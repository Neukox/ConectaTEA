import { CalendarDays, CircleCheck, List } from 'lucide-react'
import type { Icone } from '~/shared/ui'

export type Aba = 'proximas' | 'concluidas' | 'todas'

export const abas: Array<{
  id: Aba
  rotulo: string
  icone: Icone
  largura: string
}> = [
  {
    id: 'proximas',
    rotulo: 'Próximas',
    icone: CalendarDays,
    largura: 'lg:w-178',
  },
  {
    id: 'concluidas',
    rotulo: 'Concluídas',
    icone: CircleCheck,
    largura: 'lg:w-196',
  },
  { id: 'todas', rotulo: 'Todas', icone: List, largura: 'lg:w-164' },
]
