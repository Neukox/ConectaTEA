import { Brain, Cog } from 'lucide-react'
import type { ReactNode } from 'react'
import { ChatsSolidIcon, HomeSolidIcon } from '~/shared/ui/icones'
import { anosPorExtenso } from '../../domain/crianca'
import type {
  FichaDaEquipe,
  FichaDaFamilia,
  PapelNoCuidado,
} from '../../domain/ficha'
import { CicloDeCuidado, type NoDoCiclo, type Relacoes } from './CicloDeCuidado'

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
  fonoaudiologia: <ChatsSolidIcon className='size-27 text-[#ffa91f]' />,
}

/** Ciclo de cuidado montado a partir da ficha da criança. */
export function CicloDaCrianca({
  ficha: { nome, anos, foto, cuidado },
  relacoes,
  className,
}: {
  ficha: FichaDaEquipe | FichaDaFamilia
  /** Como cada pessoa participa; o texto muda com quem está lendo. */
  relacoes: Relacoes
  className?: string
}) {
  const [topo, direita, base, esquerda] = cuidado
  const no = ({ area, ...pessoa }: (typeof cuidado)[number]): NoDoCiclo => ({
    ...pessoa,
    icone: icones[area],
  })
  return (
    <CicloDeCuidado
      className={className}
      centro={{ nome, idade: anosPorExtenso(anos), foto }}
      nos={[no(topo), no(direita), no(base), no(esquerda)]}
      relacoes={relacoes}
    />
  )
}
