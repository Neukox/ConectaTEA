import { describe, expect, it } from 'vitest'
import { papeisParaConvidar, type Circulo, type Membro } from './circulo'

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
