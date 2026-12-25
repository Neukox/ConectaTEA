import { Brain, Cog, HeartHandshake } from 'lucide-react'
import type { ReactNode } from 'react'
import { ChatsSolidIcon, HomeSolidIcon } from '~/shared/ui/icones'
import { anosPorExtenso } from '../../domain/crianca'
import type {
  FichaDaEquipe,
  FichaDaFamilia,
  PapelNoCuidado,
} from '../../domain/ficha'
import { CicloDeCuidado } from './CicloDeCuidado'

const icones: Record<PapelNoCuidado, ReactNode> = {
  familia: <HomeSolidIcon className='size-27 text-[#ef4b78]' />,
  psicologia: (
    <Brain
      aria-hidden='true'
      className='size-25 text-[#9353ee]'
      strokeWidth={2.4}
    />
  ),
  terapia: (
    <Cog
      aria-hidden='true'
      className='size-25 text-[#079d92]'
      strokeWidth={2.4}
    />
  ),
  outra: (
    <HeartHandshake
      aria-hidden='true'
      className='size-25 text-[#0a5cf0]'
      strokeWidth={2.2}
    />
  ),
  fonoaudiologia: <ChatsSolidIcon className='size-27 text-[#ffa91f]' />,
}

/** Como cada pessoa participa; o texto muda com quem está lendo. */
export type Relacoes = Record<PapelNoCuidado, string[]>

/** Ciclo de cuidado montado a partir da ficha da criança. */
export function CicloDaCrianca({
  ficha: { nome, anos, foto, cuidado },
  relacoes,
  className,
}: {
  ficha: FichaDaEquipe | FichaDaFamilia
  relacoes: Relacoes
  className?: string
}) {
  return (
    <CicloDeCuidado
      className={className}
      centro={{ nome, idade: anosPorExtenso(anos), foto }}
      nos={cuidado.map(({ area, ...pessoa }) => ({
        ...pessoa,
        icone: icones[area],
        relacao: relacoes[area],
      }))}
    />
  )
}
