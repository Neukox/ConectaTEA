import {
  Ban,
  HandHeart,
  HeartPulse,
  Leaf,
  MessageCircle,
  Smile,
} from 'lucide-react'
import type { Icone, Tom } from '~/shared/ui'
import type { IdSecao } from '../../domain/passaporte'

export const secoes: Record<
  IdSecao,
  { titulo: string; icone: Icone; tom: Tom; fundo: string }
> = {
  comunico: {
    titulo: 'Como eu me comunico',
    icone: MessageCircle,
    tom: 'azul',
    fundo: 'bg-[#eef6ff]',
  },
  ajudar: {
    titulo: 'Como me ajudar',
    icone: HandHeart,
    tom: 'teal',
    fundo: 'bg-[#e9f9f6]',
  },
  incomoda: {
    titulo: 'O que me incomoda',
    icone: Ban,
    tom: 'rosa',
    fundo: 'bg-[#fff1f3]',
  },
  acalma: {
    titulo: 'O que me acalma',
    icone: Leaf,
    tom: 'teal',
    fundo: 'bg-[#e9f9f6]',
  },
  gosto: {
    titulo: 'Do que eu gosto',
    icone: Smile,
    tom: 'ambar',
    fundo: 'bg-[#fff8e9]',
  },
  saude: {
    titulo: 'Cuidados de saúde',
    icone: HeartPulse,
    tom: 'roxo',
    fundo: 'bg-[#f6f1ff]',
  },
}
