import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import type { ClienteHttp } from '~/shared/infrastructure/ClienteHttp'
import { emInstante } from '~/shared/lib/datas'
import { resumir } from '../../domain/sessao'
import { SessoesHttp } from './SessoesHttp'

const relogio = { hoje: () => '2026-12-25' }

const sessao = (id: string, hora: string, extras: object = {}) => ({
  id,
  crianca: {
    id: '7',
    nome: 'Bruna Costa',
    dataNascimento: '2019-03-10',
    fotoUrl: null,
  },
  profissional: {
    usuarioId: '1',
    nome: 'Lia Prado',
    profissao: null,
    fotoUrl: null,
  },
  inicio: emInstante('2026-12-25', hora),
  duracao: 50,
  tipo: 'INDIVIDUAL',
  modalidade: 'ONLINE',
  local: null,
  status: 'AGENDADA',
  objetivos: [],
  podeEditar: true,
  ...extras,
})

function montar(respostas: Record<string, unknown>) {
  const api = {
    ler: vi.fn(async (caminho: string) => respostas[caminho]),
    alterar: vi.fn(async () => ({ id: '9' })),
    enderecoDe: (caminho: string) => caminho,
  }
  return {
    api,
    sessoes: new SessoesHttp(api as unknown as ClienteHttp, relogio),
  }
}

describe('SessoesHttp', () => {
  beforeEach(() => {
    vi.useFakeTimers()
    vi.setSystemTime(emInstante('2026-12-25', '10:20'))
  })
  afterEach(() => vi.useRealTimers())

  it('a família recebe todas as da criança, desde a primeira', async () => {
    const { api, sessoes } = montar({ '/metas': [] })
    const porStatus: Record<string, unknown[]> = {
      AGENDADA: [sessao('3', '11:00')],
      REALIZADA: [
        sessao('1', '08:00', {
          status: 'REALIZADA',
          inicio: emInstante('2025-01-10', '08:00'),
        }),
      ],
      NAO_COMPARECEU: [sessao('2', '09:00', { status: 'NAO_COMPARECEU' })],
    }
    api.ler.mockImplementation((async (
      caminho: string,
      filtros: { status: string },
    ) => (caminho === '/metas' ? [] : porStatus[filtros.status])) as never)

    const lista = await sessoes.listarDaCrianca('7')

    expect(lista.map(({ id }) => id)).toEqual(['3', '2', '1'])
    expect(resumir(lista)).toMatchObject({
      realizadas: 1,
      faltas: 1,
      marcadas: 1,
      seguinte: { id: '3' },
    })
  })

  it('diz a situação pelo relógio e deixa as encerradas por último', async () => {
    const { sessoes } = montar({
      '/metas': [
        { crianca: { id: '7' }, titulo: 'Pedir ajuda' },
        { crianca: { id: '8' }, titulo: 'De outra criança' },
      ],
      '/sessoes': [
        sessao('1', '08:00', { status: 'REALIZADA', objetivos: ['Rotina'] }),
        sessao('2', '09:00'),
        sessao('3', '10:00'),
        sessao('4', '11:00'),
        sessao('5', '12:00', { status: 'CANCELADA' }),
      ],
    })

    const lista = await sessoes.listar()

    expect(lista.map(({ id, status }) => [id, status])).toEqual([
      ['2', 'A registrar'],
      ['3', 'Em andamento'],
      ['4', 'Agendada'],
      ['1', 'Concluída'],
    ])
    expect(lista[0]).toMatchObject({
      hora: '09:00',
      fim: '09:50',
      online: true,
      objetivos: ['Pedir ajuda'],
      podeRegistrar: true,
    })
    expect(lista[2]!.podeRegistrar).toBe(false)
    expect(lista[3]!.objetivos).toEqual(['Rotina'])
  })

  it('leva ao painel só o que ainda não terminou', async () => {
    const { sessoes } = montar({
      '/sessoes': [
        sessao('2', '09:00'),
        sessao('3', '10:00'),
        sessao('4', '11:00', { inicio: emInstante('2026-12-28', '11:00') }),
      ],
    })

    expect(await sessoes.listarProximas()).toMatchObject([
      { id: '3', agora: true, descricao: 'Sessão individual' },
      {
        id: '4',
        agora: false,
        descricao: 'Segunda, 28/12 · Sessão individual',
      },
    ])
  })

  it('registra, marca falta e desfaz pelos caminhos da API', async () => {
    const { api, sessoes } = montar({})

    await sessoes.concluir('3', { comoFoi: 'Bem', objetivos: ['Rotina'] })
    await sessoes.marcarFalta('3')
    await sessoes.restaurar('3')

    expect(api.alterar.mock.calls).toEqual([
      ['PUT', '/sessoes/3/registro', { comoFoi: 'Bem', objetivos: ['Rotina'] }],
      ['PATCH', '/sessoes/3/status', { status: 'NAO_COMPARECEU' }],
      ['PATCH', '/sessoes/3/status', { status: 'AGENDADA' }],
    ])
  })
})
