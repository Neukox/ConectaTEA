import { MessageCircle } from 'lucide-react'
import type { Icone, Tom } from '~/shared/ui'
import { DuoIcon, PuzzleIcon } from '~/shared/ui/icones'
import type { TipoSessao } from '../../domain/sessao'

export const tipos: Record<
  TipoSessao,
  { linhas: [string, string]; icone: Icone; tom: Tom }
> = {
  individual: {
    linhas: ['Sessão', 'individual'],
    icone: MessageCircle,
    tom: 'roxo',
  },
  grupo: { linhas: ['Grupo', 'de habilidades'], icone: DuoIcon, tom: 'azul' },
  ocupacional: {
    linhas: ['Terapia', 'ocupacional'],
    icone: PuzzleIcon,
    tom: 'roxo',
  },
}

export const grade =
  'lg:grid lg:grid-cols-[166fr_119fr_91fr_198fr_156fr_124fr_38fr] lg:items-center lg:pl-12 lg:pr-11'
