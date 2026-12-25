import { describe, expect, it } from 'vitest'
import { papeisParaConvidar, type Circulo, type Membro } from './circulo'
import { codigoNoTexto } from './convite'

const circulo = (
  souGestor: boolean,
  papeis: Array<Membro['papel']>,
): Circulo => ({
  souGestor,
  podeSair: true,
  membros: papeis.map((papel, i) => ({
    id: String(i),
    nome: 'Alguém',
    papel,
    detalhe: '',
    foto: '',
    podeRemover: false,
    podeReceberGestao: false,
  })),
  convites: [],
  pedidos: [],
})

describe('papeisParaConvidar', () => {
  it('sem responsável principal, a equipe só pode convidar um', () => {
    expect(
      papeisParaConvidar(circulo(false, ['profissional']), 'profissional'),
    ).toEqual(['gestor'])
  })

  it('depois disso, a equipe convida os outros', () => {
    expect(
      papeisParaConvidar(circulo(false, ['gestor']), 'profissional'),
    ).toEqual(['responsavel', 'profissional'])
  })

  it('na família, só o responsável principal convida', () => {
    const papeis = ['gestor', 'responsavel'] as const
    expect(
      papeisParaConvidar(circulo(true, [...papeis]), 'responsavel'),
    ).toHaveLength(2)
    expect(
      papeisParaConvidar(circulo(false, [...papeis]), 'responsavel'),
    ).toEqual([])
  })
})

describe('codigoNoTexto', () => {
  it('acha o código no endereço do QR Code ou sozinho', () => {
    expect(
      codigoNoTexto('https://app.exemplo/convite?codigo=ctea-7f3k-9d2m'),
    ).toBe('CTEA-7F3K-9D2M')
    expect(codigoNoTexto('CTEA-7F3K-9D2M')).toBe('CTEA-7F3K-9D2M')
    expect(codigoNoTexto('https://outro.exemplo')).toBeUndefined()
  })
})
