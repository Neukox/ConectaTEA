import { useEffect, useRef, useState } from 'react'
import { semMovimento } from '~/shared/lib/preferencias'
import { useVisto } from '~/shared/lib/useVisto'

/** Número que conta até o valor quando aparece na tela e desliza quando ele muda. */
export function Numero({
  valor,
  sufixo = '',
  className,
}: {
  valor: number
  sufixo?: string
  className?: string
}) {
  const { ref, visto } = useVisto<HTMLSpanElement>()
  /** Vazio até a contagem começar: antes disso vale o número final. */
  const [mostrado, setMostrado] = useState<number | null>(null)
  const ultimo = useRef(0)

  useEffect(() => {
    if (!visto) return
    const duracao =
      typeof IntersectionObserver === 'undefined' || semMovimento() ? 0 : 900
    const de = ultimo.current
    const inicio = performance.now()
    let quadro = 0
    const passo = (agora: number) => {
      const t = duracao
        ? Math.min(1, Math.max(0, (agora - inicio) / duracao))
        : 1
      ultimo.current = Math.round(de + (valor - de) * (1 - (1 - t) ** 3))
      setMostrado(ultimo.current)
      if (t < 1) quadro = requestAnimationFrame(passo)
    }
    quadro = requestAnimationFrame(passo)
    return () => cancelAnimationFrame(quadro)
  }, [valor, visto])

  return (
    <span
      ref={ref}
      className={className}
    >
      {mostrado ?? valor}
      {sufixo}
    </span>
  )
}
