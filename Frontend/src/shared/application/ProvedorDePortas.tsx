import { useMemo, type ReactNode } from 'react'
import { Contexto, type Ligacao } from './portas'

export function ProvedorDePortas({
  ligacoes,
  children,
}: {
  ligacoes: readonly Ligacao[]
  children: ReactNode
}) {
  const mapa = useMemo(() => new Map(ligacoes), [ligacoes])
  return <Contexto value={mapa}>{children}</Contexto>
}
