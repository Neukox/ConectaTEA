import { fireEvent, screen, within } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import { textoDaLeitura } from '~/modules/interpretador/domain'
import type { MesAtual } from '~/modules/progresso/domain/historico'
import { lerEvolucao } from '~/modules/progresso/domain/lerEvolucao'
import { lerRelacao } from '~/modules/progresso/domain/lerRelacao'
import { rotas } from '~/shared/config/rotas'
import { abrir, tocar } from './apoio'

/** Uma meta criada no dia 3 e que avançou no mesmo dia. */
const mes: MesAtual = {
  passo: 'dia',
  datas: ['1 dez', '2 dez', '3 dez'],
  habilidades: [
    {
      nome: 'Comunicação',
      comArtigo: 'a comunicação',
      valores: [null, null, 30],
    },
  ],
  sessoes: [0, 0, 1],
  anotacoes: [0, 0, 2],
  geral: [null, null, 30],
  avancos: [[0, 0, 30]],
}
const texto = (leituras: ReturnType<typeof lerEvolucao>) =>
  leituras.map(textoDaLeitura).join(' ')

describe('Mês atual no progresso', () => {
  it('conta em que dia mudou, mesmo com um mês só de medições', () => {
    expect(texto(lerEvolucao(mes, 'profissional', 'A Bruna'))).toContain(
      'Em 3 de dezembro, a comunicação subiu 30 pontos.',
    )
    expect(texto(lerEvolucao(mes, 'responsavel', 'A Bruna'))).toContain(
      'A Bruna avançou em 1 habilidade neste mês.',
    )
    expect(texto(lerRelacao(mes))).toContain(
      'Neste mês, até agora: 1 sessão e 2 anotações.',
    )
  })

  it('conta também os avanços menores que um ponto', () => {
    const pequeno = { ...mes, avancos: [[0, 0.3, 0.2]] }
    const leitura = texto(lerEvolucao(pequeno, 'profissional', 'A Bruna'))
    expect(leitura).toContain('Comunicação teve o maior avanço: 0,5 ponto')
    expect(leitura).toContain(
      'Em 2 de dezembro, a comunicação subiu 0,3 ponto.',
    )
  })

  it('não inventa avanço no primeiro dia de uma meta', () => {
    const primeiroDia: MesAtual = {
      ...mes,
      datas: ['1 dez'],
      habilidades: [{ ...mes.habilidades[0]!, valores: [0] }],
      sessoes: [0],
      anotacoes: [0],
      geral: [0],
      avancos: [[0]],
    }
    const leitura = texto(lerEvolucao(primeiroDia, 'profissional', 'A Bruna'))
    expect(leitura).toContain('Ainda não há avanço neste mês.')
    expect(leitura).not.toContain('Quando mudou?')
    expect(texto(lerRelacao(primeiroDia))).toContain(
      'Nenhuma sessão ou anotação foi registrada',
    )
  })

  it.each([rotas.prof.progresso, rotas.resp.progresso])(
    'mostra os dias e explica cada período em %s',
    async (rota) => {
      await abrir(rota)
      const filtro = screen.getByLabelText('Período das habilidades')
      const explicacoes = new Set<string>()
      for (const periodo of ['mes', '3', '6']) {
        fireEvent.change(filtro, { target: { value: periodo } })
        const [tabela] = screen.getAllByRole('table')
        expect(within(tabela!).getAllByRole('row')).toHaveLength(
          1 + { mes: 15, 3: 4, 6: 6 }[periodo]!,
        )
        await tocar(/O que isso significa\?.*Evolução/)
        await tocar('O que este período mostra?')
        const janela = within(screen.getByRole('dialog'))
        explicacoes.add(
          janela.getByRole('list', { name: 'O que este período mostra?' })
            .textContent,
        )
        fireEvent.click(janela.getByRole('button', { name: /Fechar/ }))
      }
      expect(explicacoes.size).toBe(3)
    },
  )
})
