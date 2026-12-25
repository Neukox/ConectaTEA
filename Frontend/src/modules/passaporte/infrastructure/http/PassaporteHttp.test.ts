import { describe, expect, it, vi } from 'vitest'
import { FalhaDoServidor } from '~/shared/application/FalhaDoServidor'
import type { ClienteHttp } from '~/shared/infrastructure/ClienteHttp'
import { emInstante, somarDias } from '~/shared/lib/datas'
import { LeitorHttp, LinksHttp, PassaporteHttp } from './PassaporteHttp'

const amanha = somarDias(new Date().toLocaleDateString('sv-SE'), 1)
const link = (id: string, extras: object = {}) => ({
  id,
  destino: 'ESCOLA',
  codigoFinal: '9QDM',
  expiraEm: emInstante(amanha, '12:00'),
  encerradoEm: null,
  ...extras,
})

function montar() {
  const api = { ler: vi.fn(), alterar: vi.fn() }
  return { api, cliente: api as unknown as ClienteHttp }
}

describe('PassaporteHttp', () => {
  it('fala com a API pelos nomes de seção dela', async () => {
    const { api, cliente } = montar()
    api.ler.mockResolvedValue({
      secoes: [{ secao: 'GOSTO', itens: ['Trens'], visivel: true }],
    })
    const passaporte = new PassaporteHttp(cliente)

    expect(await passaporte.listarSecoes('7')).toEqual([
      { id: 'gosto', itens: ['Trens'], visivel: true },
    ])
    await passaporte.mudarSecao('7', 'gosto', { visivel: false })
    expect(api.alterar).toHaveBeenCalledWith(
      'PATCH',
      '/criancas/7/passaporte/secoes/GOSTO',
      { visivel: false },
    )
  })
})

describe('LinksHttp', () => {
  it('mostra o endereço só do link criado agora e esconde os que acabaram', async () => {
    const { api, cliente } = montar()
    const links = new LinksHttp(cliente, (codigo) => `https://app/${codigo}`)
    api.alterar.mockResolvedValue({ ...link('2'), codigo: 'AAAA-9QDM' })
    api.ler.mockResolvedValue([
      link('2'),
      link('1'),
      link('3', { encerradoEm: emInstante('2026-01-01', '10:00') }),
      link('4', { expiraEm: emInstante('2026-01-01', '10:00') }),
    ])

    const criado = await links.criar('7', 'Escola', 7)

    expect(criado.endereco).toBe('https://app/AAAA-9QDM')
    expect(
      (await links.listar('7')).map(({ id, codigo }) => [id, codigo]),
    ).toEqual([
      ['2', 'AAAA-9QDM'],
      ['1', undefined],
    ])
  })
})

describe('LeitorHttp', () => {
  it('abre só o que a família liberou', async () => {
    const { api, cliente } = montar()
    api.alterar.mockResolvedValue({
      primeiroNome: 'Bruna',
      idade: 7,
      foto: null,
      secoes: [{ secao: 'ACALMA', itens: ['Música'] }],
    })

    expect(await new LeitorHttp(cliente).abrir('AAAA')).toMatchObject({
      o: 'Bruna',
      anos: 7,
      secoes: [{ id: 'acalma', itens: ['Música'], visivel: true }],
    })
  })

  it('trata o código que não vale mais como página indisponível', async () => {
    const { api, cliente } = montar()
    const leitor = new LeitorHttp(cliente)

    api.alterar.mockRejectedValue(
      new FalhaDoServidor(404, 'LINK_UNAVAILABLE', ''),
    )
    expect(await leitor.abrir('AAAA')).toBeNull()

    api.alterar.mockRejectedValue(new FalhaDoServidor(500, 'X', ''))
    await expect(leitor.abrir('AAAA')).rejects.toBeInstanceOf(FalhaDoServidor)
  })
})
