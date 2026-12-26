import { describe, expect, it, vi } from 'vitest'
import type { ClienteHttp } from '~/shared/infrastructure/ClienteHttp'
import { categoriaDe } from '~/shared/infrastructure/contrato'
import { MetasHttp } from './MetasHttp'

const pausada = {
  id: '5',
  autor: { nome: 'Lia Prado', profissao: null, fotoUrl: null },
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
      enderecoDe: (caminho: string) => caminho,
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

  it('conta o caminho da meta com o que mudou em cada passo', async () => {
    const api = {
      ler: vi.fn(async () => [
        {
          tipo: 'PAUSA',
          data: '2026-12-24T15:00:00Z',
          progressoAnterior: null,
          progressoAtual: null,
          texto: 'Férias',
        },
        {
          tipo: 'PROGRESSO',
          data: '2026-12-10T15:00:00Z',
          progressoAnterior: 0,
          progressoAtual: 40,
          texto: null,
        },
      ]),
    }
    const metas = new MetasHttp(api as unknown as ClienteHttp, {
      hoje: () => '2026-12-25',
    })

    expect(await metas.listarPassos('5')).toMatchObject([
      { tipo: 'pausa', dia: 'Ontem', nota: 'Férias' },
      { tipo: 'progresso', dia: '10/12', de: 0, ate: 40 },
    ])
    expect(api.ler).toHaveBeenCalledWith('/metas/5/historico')
  })

  it('envia o conteúdo editado sem mexer no progresso', async () => {
    const api = { alterar: vi.fn(async () => undefined) }
    const metas = new MetasHttp(api as unknown as ClienteHttp, {
      hoje: () => '2026-12-25',
    })

    await metas.editar('5', {
      titulo: 'Pedir ajuda',
      texto: 'Em 3 de 5 situações',
      tema: 'rotina',
      prazo: '2027-02-10',
    })

    expect(api.alterar).toHaveBeenCalledWith('PATCH', '/metas/5', {
      titulo: 'Pedir ajuda',
      descricao: 'Em 3 de 5 situações',
      categoria: categoriaDe('rotina'),
      dataFim: '2027-02-10',
    })
  })
})
