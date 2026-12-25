import { describe, expect, it, vi } from 'vitest'
import type { ClienteHttp } from '~/shared/infrastructure/ClienteHttp'
import { MetasHttp } from './MetasHttp'

const pausada = {
  id: '5',
  titulo: 'Pedir ajuda',
  descricao: null,
  categoria: 'COMUNICACAO',
  status: 'PAUSADA',
  progresso: 40,
  dataFim: '2027-01-30',
  motivoPausa: 'Férias',
  podeEditar: true,
}

describe('MetasHttp', () => {
  it('retoma a meta pausada antes de anotar o progresso e concluir', async () => {
    const api = {
      ler: vi.fn(async () => [pausada]),
      alterar: vi.fn(async () => undefined),
    }
    const metas = new MetasHttp(api as unknown as ClienteHttp, {
      hoje: () => '2026-12-25',
    })
    const [meta] = await metas.listar('7')
    expect(meta).toMatchObject({
      status: 'Pausada',
      tema: 'comunicacao',
      motivoDaPausa: 'Férias',
    })

    await metas.mudar(meta!, { status: 'Concluída', valor: 100 })

    expect(api.alterar.mock.calls).toEqual([
      ['POST', '/metas/5/retomada', {}],
      ['POST', '/metas/5/progresso', { progresso: 100 }],
      ['POST', '/metas/5/conclusao', {}],
    ])
  })
})
