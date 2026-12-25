import { useEffect, useState } from 'react'

/** O valor depois que a pessoa para de digitar, para não pedir uma busca a cada letra. */
export function useEspera<T>(valor: T, espera = 300) {
  const [parado, setParado] = useState(valor)
  useEffect(() => {
    const relogio = setTimeout(() => setParado(valor), espera)
    return () => clearTimeout(relogio)
  }, [valor, espera])
  return parado
}
