import { describe, expect, it, vi } from 'vitest'
import type { ClienteHttp } from '~/shared/infrastructure/ClienteHttp'
import { emInstante } from '~/shared/lib/datas'
import { criarCaixasHttp } from './CaixasHttp'

const daApi = (id: string, extras: object) => ({
  id,
  titulo: 'Um *bom* dia',
  lida: false,
  criadaEm: emInstante('2026-12-25', '09:00'),
  ator: { nome: 'Lia Prado', fotoUrl: null },
  crianca: { id: '7', nome: 'Bruna Costa' },
  ...extras,
})
const lista = [
  daApi('3', {
    tipo: 'ANOTACAO_CRIADA',
    recurso: { tipo: 'ANOTACAO', id: '1' },
  }),
  daApi('2', { tipo: 'CONVITE_NOVIDADE', ator: null, recurso: null }),
]

function montar() {
  const api = {
    ler: vi.fn(async () => lista),
    alterar: vi.fn(async () => undefined),
    enderecoDe: (caminho: string) => caminho,
  }
  const relogio = { hoje: () => '2026-12-25' }
  return { api, ...criarCaixasHttp(api as unknown as ClienteHttp, relogio) }
}

describe('criarCaixasHttp', () => {
  it('conta à equipe quem fez, com o título sem marcação', async () => {
    const [anotacao, outra] = await montar().profissional.listar()

    expect(anotacao).toMatchObject({
      tipo: 'nova',
      titulo: [
        '*Lia Prado* compartilhou uma nova *anotação*',
        'sobre *Bruna Costa.*',
      ],
      texto: ['Um bom dia'],
      dia: 'Hoje',
      sobre: { assunto: 'anotacao', crianca: '7' },
    })
    expect(outra).toMatchObject({
      tipo: 'equipe',
      titulo: ['*Um bom dia*'],
      sobre: { assunto: 'crianca', crianca: '7' },
    })
  })

  it('resume para a família', async () => {
    const [anotacao, outra] = await montar().responsavel.listar()

    expect(anotacao).toMatchObject({
      titulo: 'Nova anotação compartilhada',
      nota: 'Um bom dia',
    })
    expect(outra!.titulo).toBe('Um bom dia')
  })

  it('desfaz devolvendo cada aviso ao estado de antes', async () => {
    const { api, profissional } = montar()
    const [a, b] = await profissional.listar()

    await profissional.restaurar([a!, { ...b!, lida: true }])

    expect(api.alterar.mock.calls).toEqual([
      ['POST', '/notificacoes/restauracao', { ids: ['2'], naoLidas: false }],
      ['POST', '/notificacoes/restauracao', { ids: ['3'], naoLidas: true }],
    ])
  })
})
