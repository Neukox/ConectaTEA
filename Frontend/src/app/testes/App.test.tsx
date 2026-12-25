import { screen } from '@testing-library/react'
import { describe, expect, it, vi } from 'vitest'
import { rotas } from '~/shared/config/rotas'
import { abrir } from './apoio'

const enderecos = [
  rotas.home,
  rotas.homeAmpliada,
  rotas.login,
  rotas.registro,
  rotas.recuperar,
  rotas.novaSenha,
  rotas.confirmarEmail,
  ...Object.values(rotas.prof),
  ...Object.values(rotas.resp),
]

describe('App', () => {
  it.each(enderecos)(
    'abre %s com um título, conteúdo principal e link para pular',
    async (rota) => {
      const erro = vi.spyOn(console, 'error').mockImplementation(() => {})
      await abrir(rota)
      expect(screen.getAllByRole('heading', { level: 1 })).toHaveLength(1)
      expect(screen.getByRole('main')).toHaveAttribute('id', 'conteudo')
      expect(
        screen.getByRole('link', { name: /^(ir|pular) para o conteúdo/i }),
      ).toHaveAttribute('href', '#conteudo')
      expect(erro).not.toHaveBeenCalled()
      erro.mockRestore()
    },
  )

  it('mostra uma saída quando o endereço não existe', async () => {
    await abrir('/nao-existe')
    expect(
      screen.getByRole('link', { name: 'Voltar ao início' }),
    ).toHaveAttribute('href', '/')
  })
})
