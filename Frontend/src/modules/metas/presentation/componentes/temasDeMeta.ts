import { BookOpen } from 'lucide-react'
import type { Icone, Tom } from '~/shared/ui'
import { ChatSolidIcon, GroupIcon, HomeSolidIcon } from '~/shared/ui/icones'
import type { TemaMeta } from '../../domain/meta'

export const temasDeMeta: Record<TemaMeta, { icone: Icone; tom: Tom }> = {
  comunicacao: { icone: ChatSolidIcon, tom: 'azul' },
  rotina: { icone: HomeSolidIcon, tom: 'teal' },
  social: { icone: GroupIcon, tom: 'roxo' },
  atencao: { icone: BookOpen, tom: 'ambar' },
}
