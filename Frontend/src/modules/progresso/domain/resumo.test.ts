import { expect, it } from 'vitest'
import { avancosDaFamilia } from './resumo'

it('mostra o avanço que ainda não completou um passo', () => {
  const [comunicacao, autonomia] = avancosDaFamilia({
    habilidades: [
      { nome: 'Comunicação', comArtigo: 'a comunicação', valores: [0, 20] },
      { nome: 'Autonomia', comArtigo: 'a autonomia', valores: [40, 60] },
    ],
  })
  expect(comunicacao).toMatchObject({ feitos: 0, aCaminho: true })
  expect(autonomia).toMatchObject({ feitos: 2, aCaminho: false })
})

it('só mostra as áreas que têm meta registrada', () => {
  const avancos = avancosDaFamilia({
    habilidades: [
      { nome: 'Comunicação', comArtigo: 'a comunicação', valores: [null, 100] },
    ],
  })
  expect(avancos.map(({ titulo }) => titulo)).toEqual(['Comunicação funcional'])
})
