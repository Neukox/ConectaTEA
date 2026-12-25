export interface Area {
  x: number
  y: number
  w: number
  h: number
}
interface Tamanho {
  w: number
  h: number
}

/** Respiro entre o item e a moldura de luz. */
const FOLGA = 8
const DISTANCIA_DA_BORDA = 6
const MARGEM_DO_BALAO = 14

/** Moldura em volta do item, sempre inteira dentro da janela. */
export function moldura(item: DOMRect, janela: Tamanho): Area {
  const x = Math.max(DISTANCIA_DA_BORDA, item.left - FOLGA)
  const y = Math.max(DISTANCIA_DA_BORDA, item.top - FOLGA)
  return {
    x,
    y,
    w: Math.min(janela.w - DISTANCIA_DA_BORDA, item.right + FOLGA) - x,
    h: Math.min(janela.h - DISTANCIA_DA_BORDA, item.bottom + FOLGA) - y,
  }
}

/** Recorte que deixa livre só o item: o resto da página não responde durante a lição. */
export function recorte({ x, y, w, h }: Area) {
  const [direita, base] = [x + w, y + h]
  return `polygon(evenodd, 0 0, 100% 0, 100% 100%, 0 100%, 0 0, ${x}px ${y}px, ${direita}px ${y}px, ${direita}px ${base}px, ${x}px ${base}px, ${x}px ${y}px)`
}

/** Onde o balão cabe sem cobrir o item: embaixo, em cima, à direita ou à esquerda. */
export function lugarDoBalao(
  item: Area | null,
  balao: Tamanho,
  janela: Tamanho,
) {
  const m = MARGEM_DO_BALAO
  const meio = (janela.w - balao.w) / 2
  if (!item) return { x: meio, y: (janela.h - balao.h) / 2 }

  const [direita, base] = [item.x + item.w, item.y + item.h]
  const dentro = (valor: number, fim: number) =>
    Math.min(Math.max(m, valor), fim - m)
  const centrado = dentro(item.x + item.w / 2 - balao.w / 2, janela.w - balao.w)
  const alinhado = dentro(item.y, janela.h - balao.h)

  if (base + m + balao.h < janela.h) return { x: centrado, y: base + m }
  if (item.y - m - balao.h > 0) return { x: centrado, y: item.y - m - balao.h }
  if (direita + m * 2 + balao.w < janela.w)
    return { x: direita + m, y: alinhado }
  if (item.x - m * 2 - balao.w > 0)
    return { x: item.x - m - balao.w, y: alinhado }

  // Não cabe ao lado: fica na base, do lado que tiver mais espaço em telas largas.
  const sobraNaDireita = janela.w - direita > item.x && janela.w > 1000
  return {
    x: sobraNaDireita ? janela.w - balao.w - m : meio,
    y: janela.h - balao.h - m,
  }
}
