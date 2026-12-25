import { useState, type PointerEvent } from 'react'

/** Peças comuns aos gráficos de linha e de barra desenhados em SVG. */

/** Curva suave que nunca ultrapassa os pontos medidos. */
export function curva(pontos: Array<[number, number]>) {
  return pontos.reduce((d, [x, y], i) => {
    if (i === 0) return `M${x} ${y}`
    const [xa, ya] = pontos[i - 1]!
    const meio = (x - xa) * 0.4
    return `${d}C${xa + meio} ${ya} ${x - meio} ${y} ${x} ${y}`
  }, '')
}

/** Mês mais próximo do mouse ou do dedo, em unidades do desenho. */
export function useToqueNoMes(xs: number[], largura: number) {
  const [mes, setMes] = useState<number | null>(null)
  const ler = (e: PointerEvent<SVGSVGElement>) => {
    const caixa = e.currentTarget.getBoundingClientRect()
    const x = ((e.clientX - caixa.left) / caixa.width) * largura
    const perto = xs.reduce(
      (m, v, i) => (Math.abs(v - x) < Math.abs(xs[m]! - x) ? i : m),
      0,
    )
    setMes(perto)
  }
  return {
    mes,
    eventos: {
      onPointerMove: ler,
      onPointerDown: ler,
      onPointerLeave: (e: PointerEvent) =>
        e.pointerType === 'mouse' && setMes(null),
    },
  }
}
