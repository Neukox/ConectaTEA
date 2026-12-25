import { useEffect, useRef } from 'react'
import { semMovimento } from './preferencias'

/** Desloca o elemento poucos pixels na direção do mouse, para dar profundidade à ilustração. */
export function useParalaxe<T extends HTMLElement>(alcance = 8) {
  const ref = useRef<T>(null)
  useEffect(() => {
    if (!window.matchMedia?.('(hover: hover)').matches) return
    const mover = (e: PointerEvent) => {
      if (!ref.current || semMovimento()) return
      const x = (e.clientX / innerWidth - 0.5) * -2 * alcance
      const y = (e.clientY / innerHeight - 0.5) * -2 * alcance
      ref.current.style.translate = `${x}px ${y}px`
    }
    window.addEventListener('pointermove', mover, { passive: true })
    return () => window.removeEventListener('pointermove', mover)
  }, [alcance])
  return ref
}
