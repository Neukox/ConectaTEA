import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import { ClienteHttp } from './ClienteHttp'

const json = (status: number, corpo: unknown) =>
  new Response(JSON.stringify(corpo), { status })

describe('ClienteHttp', () => {
  const buscar = vi.fn<typeof fetch>()
  const api = () => new ClienteHttp('http://api.test/api/')
  const enviado = (n: number) => buscar.mock.calls[n]![1]!

  beforeEach(() => vi.stubGlobal('fetch', buscar))
  afterEach(() => {
    buscar.mockReset()
    vi.unstubAllGlobals()
  })

  it('lê com o cookie da sessão e sem buscar a proteção CSRF', async () => {
    buscar.mockResolvedValueOnce(json(200, { nome: 'Ana' }))
    await expect(api().ler('/auth/me')).resolves.toEqual({ nome: 'Ana' })
    expect(buscar.mock.calls[0]![0]).toBe('http://api.test/api/auth/me')
    expect(enviado(0).credentials).toBe('include')
  })

  it('busca a proteção CSRF uma vez e a envia em toda alteração', async () => {
    buscar
      .mockResolvedValueOnce(json(200, { token: 'abc' }))
      .mockImplementation(async () => new Response(null, { status: 204 }))
    const cliente = api()
    await cliente.alterar('POST', '/auth/logout')
    await cliente.alterar('PUT', '/auth/password', { novaSenha: 'x' })
    expect(buscar).toHaveBeenCalledTimes(3)
    expect(enviado(1).headers).toEqual({ 'X-XSRF-TOKEN': 'abc' })
    expect(enviado(2).headers).toMatchObject({ 'X-XSRF-TOKEN': 'abc' })
  })

  it('renova a proteção recusada e repete uma única vez', async () => {
    const recusa = () =>
      json(403, { code: 'CSRF_INVALID', message: 'Proteção vencida' })
    buscar
      .mockResolvedValueOnce(json(200, { token: 'velho' }))
      .mockResolvedValueOnce(recusa())
      .mockResolvedValueOnce(json(200, { token: 'novo' }))
      .mockResolvedValueOnce(recusa())
    await expect(api().alterar('POST', '/x')).rejects.toMatchObject({
      codigo: 'CSRF_INVALID',
    })
    expect(buscar).toHaveBeenCalledTimes(4)
    expect(enviado(3).headers).toEqual({ 'X-XSRF-TOKEN': 'novo' })
  })

  it('repassa a explicação da API, mas nunca o detalhe de um erro interno', async () => {
    buscar.mockResolvedValueOnce(
      json(409, { code: 'EMAIL', message: 'E-mail já cadastrado' }),
    )
    await expect(api().ler('/x')).rejects.toThrow('E-mail já cadastrado')
    buscar.mockResolvedValueOnce(json(500, { message: 'relation "x"' }))
    await expect(api().ler('/x')).rejects.toThrow(/não conseguiu responder/)
  })
})
