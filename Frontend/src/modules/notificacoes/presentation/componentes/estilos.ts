import { Lock, Pencil, Share2, SquarePen, Trash2, Users } from 'lucide-react'
import type { Icone, Tom } from '~/shared/ui'
import {
  CalendarSolidIcon,
  DocIcon,
  PersonAddIcon,
  TargetIcon,
} from '~/shared/ui/icones'
import type { TipoAviso, TipoNotificacao } from '../../domain/notificacao'

export const estiloDaNotificacao: Record<
  TipoNotificacao,
  { icone: Icone; tom: Tom }
> = {
  nova: { icone: DocIcon, tom: 'roxo' },
  atualizada: { icone: SquarePen, tom: 'teal' },
  visibilidade: { icone: Users, tom: 'ambar' },
  removida: { icone: Trash2, tom: 'rosa' },
  sessao: { icone: CalendarSolidIcon, tom: 'roxo' },
  meta: { icone: TargetIcon, tom: 'teal' },
  equipe: { icone: PersonAddIcon, tom: 'roxo' },
}

export const estiloDoAviso: Record<TipoAviso, { icone: Icone; tom: Tom }> = {
  nova: { icone: DocIcon, tom: 'roxo' },
  atualizada: { icone: Pencil, tom: 'azul' },
  removida: { icone: Trash2, tom: 'rosa' },
  compartilhada: { icone: Share2, tom: 'teal' },
  privada: { icone: Lock, tom: 'marinho' },
  sessao: { icone: CalendarSolidIcon, tom: 'roxo' },
  meta: { icone: TargetIcon, tom: 'teal' },
  equipe: { icone: PersonAddIcon, tom: 'roxo' },
}
