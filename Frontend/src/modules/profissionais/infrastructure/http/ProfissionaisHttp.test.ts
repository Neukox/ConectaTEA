import { describe, expect, it, vi } from 'vitest'
import type { ClienteHttp } from '~/shared/infrastructure/ClienteHttp'
import { ConexoesHttp, DiretorioHttp } from './ProfissionaisHttp'

const pessoa = (id: string, nome: string) => ({
  id,
  nome,
  profissao: null,
  fotoUrl: null,
})

function montar(respostas: Record<string, unknown>) {
  const ler = vi.fn(async (caminho: string) => respostas[caminho])
  return { ler, api: { ler } as unknown as ClienteHttp }
}

describe('DiretorioHttp', () => {
  it('deixa de fora quem está procurando e os filtros vazios', async () => {
    const { api, ler } = montar({
      '/profissionais/me': { id: '1' },
      '/profissionais': {
        itens: [
          { ...pessoa('1', 'Lia'), registroProfissional: null, areas: [] },
          {
            ...pessoa('2', 'Davi'),
            registroProfissional: 'CRP 1',
            areas: [{ id: '9', nome: 'Fala' }],
          },
        ],
        temMais: true,
      },
    })

    const pagina = await new DiretorioHttp(api).buscar(
      { texto: '', area: '' },
      1,
    )

    expect(pagina).toMatchObject({
      itens: [{ id: '2', profissao: 'Profissional', areas: ['Fala'] }],
      temMais: true,
    })
    expect(ler).toHaveBeenCalledWith('/profissionais', {
      busca: undefined,
      areaId: undefined,
      pagina: 1,
    })
  })
})

describe('ConexoesHttp', () => {
  it('separa o pedido que chegou do que foi enviado', async () => {
    const conexao = (id: string, status: string, enviada: boolean) => ({
      id,
      status,
      enviada,
      profissional: pessoa(id, 'Davi'),
    })
    const { api } = montar({
      '/conexoes': [
        conexao('1', 'PENDENTE', false),
        conexao('2', 'PENDENTE', true),
        conexao('3', 'ACEITO', true),
      ],
    })

    const conexoes = await new ConexoesHttp(api).listar()

    expect(conexoes.map(({ situacao }) => situacao)).toEqual([
      'recebida',
      'enviada',
      'aceita',
    ])
  })
})
