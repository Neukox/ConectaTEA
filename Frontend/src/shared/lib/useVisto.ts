import { useEffect, useRef, useState } from 'react'

/** Avisa quando o elemento aparece na tela pela primeira vez. */
export function useVisto<T extends Element>() {
  const ref = useRef<T>(null)
  const [visto, setVisto] = useState(
    () => typeof IntersectionObserver === 'undefined',
  )

  useEffect(() => {
    if (visto || !ref.current) return
    const observador = new IntersectionObserver(
      ([entrada]) => entrada?.isIntersecting && setVisto(true),
      { rootMargin: '0px 0px -6% 0px' },
    )
    observador.observe(ref.current)
    return () => observador.disconnect()
  }, [visto])

  return { ref, visto }
}
