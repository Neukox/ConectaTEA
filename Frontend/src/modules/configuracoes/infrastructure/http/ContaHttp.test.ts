import { describe, expect, it, vi } from 'vitest'
import type { ClienteHttp } from '~/shared/infrastructure/ClienteHttp'
import { erroDaFoto } from '~/shared/domain/foto'
import { nomeDoRegistro } from '../../domain/conta'
import { ContaHttp } from './ContaHttp'

describe('ContaHttp', () => {
  it('junta a conta, o perfil e só as sessões da própria pessoa', async () => {
    const respostas: Record<string, unknown> = {
      '/users/me': {
        nome: 'Lia Prado',
        email: 'lia@exemplo.com',
        telefone: null,
        fotoUrl: null,
      },
      '/profissionais/me': { profissao: null, registroProfissional: 'CRP 1' },
      '/painel': { criancas: 2 },
      '/sessoes': [{ podeEditar: true }, { podeEditar: false }],
    }
    const api = { ler: vi.fn(async (caminho: string) => respostas[caminho]) }

    const conta = new ContaHttp(api as unknown as ClienteHttp)

    expect(await conta.obter()).toMatchObject({
      profissao: '',
      registro: 'CRP 1',
      telefone: '',
      criancas: 2,
      sessoesRealizadas: 1,
    })
  })
})

describe('conta', () => {
  it('dá ao registro o nome usado em cada profissão', () => {
    expect(nomeDoRegistro('Psicóloga')).toBe('CRP')
    expect(nomeDoRegistro('Psicopedagoga')).toBe('Registro profissional')
  })

  it('recusa um arquivo que a API não aceitaria', () => {
    expect(erroDaFoto({ type: 'application/pdf', size: 10 })).toMatch(/JPG/)
    expect(erroDaFoto({ type: 'image/png', size: 6_000_000 })).toMatch(/5 MB/)
    expect(erroDaFoto({ type: 'image/png', size: 10 })).toBeUndefined()
  })
})
