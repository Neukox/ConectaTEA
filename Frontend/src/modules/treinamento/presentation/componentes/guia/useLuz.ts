import { useCallback, useEffect, useRef, useState } from 'react'
import { semMovimento } from '~/shared/lib/preferencias'
import type { Passo } from '../../conteudo/roteiros'
import { encontrar } from './encontrar'
import { lugarDoBalao, moldura, recorte, type Area } from './geometria'

/** Tempo para a tela do passo carregar antes de seguir sem o item. */
const ESPERA_PELO_ITEM = 2500
/** Pausa para a pessoa ver o resultado do próprio toque. */
const ESPERA_DEPOIS_DO_TOQUE = 350
const SUAVIDADE = 0.22

function rolarAte(item: HTMLElement, direto: boolean) {
  const alto = item.offsetHeight > innerHeight * 0.45
  item.scrollIntoView({
    block: alto ? 'start' : 'center',
    behavior: direto ? 'instant' : 'smooth',
  })
}

/** Aproxima a luz do destino a cada quadro, até encostar. */
function aproximar(luz: Area, destino: Area, ritmo: number) {
  for (const k of ['x', 'y', 'w', 'h'] as const) {
    luz[k] += (destino[k] - luz[k]) * ritmo
    if (Math.abs(destino[k] - luz[k]) < 0.4) luz[k] = destino[k]
  }
}

/**
 * Acompanha o item do passo na tela real: move a luz, posiciona o balão e libera só o item
 * quando a pessoa precisa tocar nele. Escreve direto no estilo para não refazer a tela a 60 fps.
 */
export function useLuz(passo: Passo, aoTocarNoItem: () => void) {
  const luz = useRef<HTMLDivElement>(null)
  const bloqueio = useRef<HTMLDivElement>(null)
  const balao = useRef<HTMLDivElement>(null)
  const centro = useRef<{ x: number; y: number } | null>(null)
  const [semItem, setSemItem] = useState<Passo | null>(null)

  useEffect(() => {
    let item: HTMLElement | null = null
    let quadro = 0
    let depoisDoToque = 0
    const inicio = performance.now()
    const direto = semMovimento()
    const posicao: Area = { x: innerWidth / 2, y: innerHeight / 2, w: 0, h: 0 }

    const clicar = (e: MouseEvent) => {
      if (!passo.faca || !item?.contains(e.target as Node)) return
      window.clearTimeout(depoisDoToque)
      depoisDoToque = window.setTimeout(aoTocarNoItem, ESPERA_DEPOIS_DO_TOQUE)
    }

    const procurar = () => {
      if (!passo.alvo || item?.isConnected) return
      item = encontrar(passo.alvo)
      if (item) {
        rolarAte(item, direto)
        setSemItem(null)
      } else if (performance.now() - inicio > ESPERA_PELO_ITEM)
        setSemItem(passo)
    }

    const desenhar = () => {
      quadro = requestAnimationFrame(desenhar)
      procurar()
      const caixa = balao.current
      if (!caixa || !luz.current || !bloqueio.current) return

      const janela = { w: innerWidth, h: innerHeight }
      const area = item && moldura(item.getBoundingClientRect(), janela)
      centro.current = area && {
        x: area.x + area.w / 2,
        y: area.y + area.h / 2,
      }

      const destino = area ?? { x: janela.w / 2, y: janela.h / 2, w: 0, h: 0 }
      aproximar(posicao, destino, direto ? 1 : SUAVIDADE)
      luz.current.style.transform = `translate(${posicao.x}px, ${posicao.y}px)`
      luz.current.style.width = `${Math.max(0, posicao.w)}px`
      luz.current.style.height = `${Math.max(0, posicao.h)}px`
      bloqueio.current.style.clipPath =
        passo.faca && area ? recorte(area) : 'none'

      const lugar = lugarDoBalao(
        area,
        { w: caixa.offsetWidth, h: caixa.offsetHeight },
        janela,
      )
      caixa.style.transform = `translate(${lugar.x}px, ${lugar.y}px)`
      caixa.style.opacity = '1'
    }

    document.addEventListener('click', clicar, true)
    quadro = requestAnimationFrame(desenhar)
    return () => {
      cancelAnimationFrame(quadro)
      document.removeEventListener('click', clicar, true)
      window.clearTimeout(depoisDoToque)
    }
  }, [passo, aoTocarNoItem])

  /** Centro do item destacado, para onde o Capi olha e aponta. */
  const olhar = useCallback(() => centro.current, [])
  return {
    luz,
    bloqueio,
    balao,
    olhar,
    achou: !!passo.alvo && semItem !== passo,
  }
}
