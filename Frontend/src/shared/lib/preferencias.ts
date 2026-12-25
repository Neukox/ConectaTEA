import { useSyncExternalStore } from 'react'
import { gravar, ler } from './guardar'

export interface Preferencias {
  /** Desliga as animações além do que o sistema operacional já pede. */
  menosMovimento: boolean
  /** Letra maior no celular e no tablet. */
  letraGrande: boolean
  /** O Capi fala sozinho durante a apresentação e a visita guiada. */
  vozDoCapi: boolean
}

const CHAVE = 'conectatea.preferencias'
const padrao: Preferencias = {
  menosMovimento: false,
  letraGrande: false,
  vozDoCapi: true,
}

function carregar(): Preferencias {
  try {
    return {
      ...padrao,
      ...(JSON.parse(ler(CHAVE) ?? '{}') as Partial<Preferencias>),
    }
  } catch {
    return padrao
  }
}

let atual = carregar()
const ouvintes = new Set<() => void>()

function aplicar() {
  document.documentElement.toggleAttribute(
    'data-menos-movimento',
    atual.menosMovimento,
  )
  document.documentElement.toggleAttribute(
    'data-letra-grande',
    atual.letraGrande,
  )
}
aplicar()

export function mudarPreferencias(mudanca: Partial<Preferencias>) {
  atual = { ...atual, ...mudanca }
  gravar(CHAVE, JSON.stringify(atual))
  aplicar()
  ouvintes.forEach((avisar) => avisar())
}

export function usePreferencias() {
  return useSyncExternalStore(
    (ouvinte) => {
      ouvintes.add(ouvinte)
      return () => ouvintes.delete(ouvinte)
    },
    () => atual,
  )
}

/** Verdadeiro quando a pessoa pediu menos movimento, no sistema ou no ConectaTEA. */
export function semMovimento() {
  return (
    atual.menosMovimento ||
    window.matchMedia?.('(prefers-reduced-motion: reduce)').matches === true
  )
}
