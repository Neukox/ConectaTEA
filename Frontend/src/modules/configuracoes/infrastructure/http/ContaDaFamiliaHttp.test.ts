import { expect, it, vi } from 'vitest'
import type { ClienteHttp } from '~/shared/infrastructure/ClienteHttp'
import { ContaDaFamiliaHttp } from './ContaDaFamiliaHttp'

it('lê a própria conta e grava só o que a família pode mudar', async () => {
  const api = {
    ler: vi.fn().mockResolvedValue({
      nome: 'Ana Costa',
      email: 'ana@exemplo.com',
      telefone: null,
      endereco: null,
      fotoUrl: '/fotos/1',
      emailConfirmado: false,
    }),
    alterar: vi.fn(),
    enderecoDe: (caminho: string) => `http://api${caminho}`,
  }
  const servico = new ContaDaFamiliaHttp(api as unknown as ClienteHttp)
  await expect(servico.obter()).resolves.toEqual({
    nome: 'Ana Costa',
    email: 'ana@exemplo.com',
    telefone: '',
    endereco: '',
    emailConfirmado: false,
    foto: 'http://api/fotos/1',
  })
  const mudanca = { nome: 'Ana', telefone: '71 9999', endereco: 'Salvador' }
  await servico.salvar(mudanca)
  expect(api.alterar).toHaveBeenCalledWith('PATCH', '/users/me', mudanca)
})
