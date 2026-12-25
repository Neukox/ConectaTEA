import { describe, expect, it, vi } from 'vitest'
import { FalhaDoServidor } from '~/shared/application/FalhaDoServidor'
import type { ClienteHttp } from '~/shared/infrastructure/ClienteHttp'
import { AcessoHttp } from './AcessoHttp'

const conta = {
  nome: 'Ana Souza',
  email: 'ana@exemplo.com',
  perfil: 'RESPONSAVEL',
  profissao: null,
  fotoUrl: null,
}
const expirada = new FalhaDoServidor(401, 'SESSION_EXPIRED', 'Sessão expirada')

function montar() {
  const api = { ler: vi.fn(), alterar: vi.fn() }
  return { api, acesso: new AcessoHttp(api as unknown as ClienteHttp) }
}

describe('AcessoHttp', () => {
  it('traduz a conta da API para o vocabulário das telas', async () => {
    const { api, acesso } = montar()
    api.ler.mockResolvedValueOnce(conta)
    await expect(acesso.obterUsuario()).resolves.toEqual({
      nome: 'Ana Souza',
      email: 'ana@exemplo.com',
      perfil: 'responsavel',
      papel: 'Responsável',
      foto: undefined,
    })
  })

  it('sem sessão, não há usuário; outra falha continua sendo falha', async () => {
    const { api, acesso } = montar()
    api.ler.mockRejectedValueOnce(expirada)
    await expect(acesso.obterUsuario()).resolves.toBeNull()
    api.ler.mockRejectedValueOnce(new TypeError('sem rede'))
    await expect(acesso.obterUsuario()).rejects.toThrow('sem rede')
  })

  it('cria a conta e entra nela', async () => {
    const { api, acesso } = montar()
    api.alterar.mockResolvedValue(conta)
    const dados = { email: 'ana@exemplo.com', senha: 'abcd1234' }
    await expect(
      acesso.criarConta({ ...dados, nome: 'Ana', perfil: 'responsavel' }),
    ).resolves.toBe('responsavel')
    expect(api.alterar.mock.calls).toEqual([
      [
        'POST',
        '/auth/register',
        { ...dados, nome: 'Ana', perfil: 'RESPONSAVEL' },
      ],
      ['POST', '/auth/login', dados],
    ])
  })

  it('sair de uma sessão já terminada não é erro', async () => {
    const { api, acesso } = montar()
    api.alterar.mockRejectedValueOnce(expirada)
    await expect(acesso.sair()).resolves.toBeUndefined()
  })
})
