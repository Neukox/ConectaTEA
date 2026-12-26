import { expect, it, vi } from 'vitest'
import type { ClienteHttp } from '~/shared/infrastructure/ClienteHttp'
import { emInstante } from '~/shared/lib/datas'
import { VinculosHttp } from './VinculosHttp'

it('mostra o dia da resposta ou, enquanto ela não vem, o do pedido', async () => {
  const pedido = {
    criancaPrimeiroNome: 'Bruna',
    papel: 'RESPONSAVEL',
    criadaEm: emInstante('2026-12-20', '10:00'),
  }
  const api = {
    ler: vi.fn().mockResolvedValue([
      { ...pedido, id: '2', status: 'PENDENTE', decididaEm: null },
      {
        ...pedido,
        id: '1',
        status: 'RECUSADA',
        decididaEm: emInstante('2026-12-21', '10:00'),
      },
    ]),
  } as unknown as ClienteHttp

  expect(await new VinculosHttp(api).listarPedidosFeitos()).toEqual([
    {
      id: '2',
      crianca: 'Bruna',
      papel: 'responsavel',
      situacao: 'aguardando',
      dia: '20/12/2026',
    },
    {
      id: '1',
      crianca: 'Bruna',
      papel: 'responsavel',
      situacao: 'recusado',
      dia: '21/12/2026',
    },
  ])
})
