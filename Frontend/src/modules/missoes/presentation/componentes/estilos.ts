import { Check, CloudSun, HandHelping } from 'lucide-react'
import type { Icone } from '~/shared/ui'
import { respostas, type Resposta } from '../../domain/missao'

/** Cada resposta tem ícone e palavra próprios, para não depender só da cor. */
export const estiloDaResposta: Record<
  Resposta,
  { icone: Icone; cheio: string; suave: string }
> = {
  conseguiu: {
    icone: Check,
    cheio: 'border-[#0b8a7f] bg-[#0b8a7f] text-white',
    suave: 'text-teal-strong',
  },
  ajuda: {
    icone: HandHelping,
    cheio: 'border-primary bg-primary text-white',
    suave: 'text-primary-strong',
  },
  'nao-deu': {
    icone: CloudSun,
    cheio: 'border-[#a85a00] bg-[#a85a00] text-white',
    suave: 'text-amber-strong',
  },
}
export const ordem = Object.keys(respostas) as Resposta[]
