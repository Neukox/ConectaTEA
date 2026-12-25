import { lazy, type ComponentType } from 'react'
import type { RouteObject } from 'react-router'

/** Endereços que um módulo oferece, separados por quem pode abrir. */
export interface RotasDoModulo {
  /** Abertas sem conta. */
  publicas?: RouteObject[]
  profissional?: RouteObject[]
  responsavel?: RouteObject[]
}

/** Baixa o código da tela só quando a pessoa entra nela. */
export const tela = <Nome extends string>(
  nome: Nome,
  carregar: () => Promise<Record<Nome, ComponentType>>,
) => lazy(async () => ({ default: (await carregar())[nome] }))
