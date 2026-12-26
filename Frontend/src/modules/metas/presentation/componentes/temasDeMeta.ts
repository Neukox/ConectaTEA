import { Activity, BookOpen } from 'lucide-react'
import type { Tema } from '~/shared/domain/tema'
import type { Icone, Tom } from '~/shared/ui'
import {
  ChatSolidIcon,
  GroupIcon,
  HeartIcon,
  HomeSolidIcon,
} from '~/shared/ui/icones'

export const temasDeMeta: Record<Tema, { icone: Icone; tom: Tom }> = {
  comunicacao: { icone: ChatSolidIcon, tom: 'azul' },
  rotina: { icone: HomeSolidIcon, tom: 'teal' },
  social: { icone: GroupIcon, tom: 'roxo' },
  atencao: { icone: BookOpen, tom: 'ambar' },
  regulacao: { icone: HeartIcon, tom: 'ambar' },
  motora: { icone: Activity, tom: 'teal' },
}

export const estiloStatus = {
  'Em andamento': { tom: 'teal', barra: 'bg-[#17aa9c]' },
  Pausada: { tom: 'roxo', barra: 'bg-[#a673f2]' },
  Concluída: { tom: 'azul', barra: 'bg-[#1767f5]' },
} as const
