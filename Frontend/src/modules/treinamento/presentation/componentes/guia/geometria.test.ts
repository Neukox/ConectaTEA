import { describe, expect, it } from 'vitest'
import { lugarDoBalao, moldura } from './geometria'

const celular = { w: 390, h: 844 }
const computador = { w: 1672, h: 941 }
const balao = { w: 366, h: 260 }

describe('moldura', () => {
  it('não passa da borda da janela em itens maiores que ela', () => {
    const m = moldura(new DOMRect(0, 40, 390, 2000), celular)
    expect(m).toEqual({ x: 6, y: 32, w: 378, h: 806 })
  })
})

describe('lugarDoBalao', () => {
  it('fica no centro quando o passo não aponta para um item', () => {
    expect(lugarDoBalao(null, balao, celular)).toEqual({ x: 12, y: 292 })
  })
  it('prefere embaixo do item e sobe quando não cabe', () => {
    const alto = lugarDoBalao({ x: 20, y: 100, w: 300, h: 80 }, balao, celular)
    expect(alto.y).toBe(194)
    const baixo = lugarDoBalao({ x: 20, y: 700, w: 300, h: 80 }, balao, celular)
    expect(baixo.y).toBe(426)
  })
  it('vai para o lado de itens que ocupam a altura toda', () => {
    const lado = lugarDoBalao({ x: 6, y: 6, w: 300, h: 929 }, balao, computador)
    expect(lado).toEqual({ x: 320, y: 14 })
  })
})
