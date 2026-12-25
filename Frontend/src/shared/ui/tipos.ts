import type { ComponentType } from 'react'

export type Tom =
  'azul' | 'teal' | 'roxo' | 'ambar' | 'rosa' | 'marinho' | 'gelo'
export type Icone = ComponentType<{ className?: string; strokeWidth?: number }>
