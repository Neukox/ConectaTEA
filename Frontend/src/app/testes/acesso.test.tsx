import { screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, expect, it } from 'vitest'
import {
  erroDeEmail,
  erroDeSenhaNova,
} from '~/modules/autenticacao/domain/validacao'
import { rotas } from '~/shared/config/rotas'
import { abrir } from './apoio'

describe('validação', () => {
  it('aceita e-mails completos e recusa os incompletos', () => {
    expect(erroDeEmail('ana@exemplo.com')).toBeUndefined()
    expect(erroDeEmail('')).toBe('Informe o seu e-mail.')
    expect(erroDeEmail('ana@exemplo')).toMatch(/Confira o e-mail/)
  })

  it('exige senha com 8 caracteres, letras e números', () => {
    expect(erroDeSenhaNova('abc123')).toMatch(/8 caracteres/)
    expect(erroDeSenhaNova('abcdefgh')).toMatch(/letras e números/)
    expect(erroDeSenhaNova('abcd1234')).toBeUndefined()
  })
})

describe('login', () => {
  it('explica o erro e leva o foco ao primeiro campo', async () => {
    await abrir(rotas.login)
    const usuario = userEvent.setup()
    await usuario.click(screen.getByRole('button', { name: 'Entrar' }))
    const email = screen.getByLabelText('E-mail')
    expect(email).toHaveFocus()
    expect(email).toBeInvalid()
    expect(email).toHaveAccessibleDescription('Informe o seu e-mail.')
  })

  it('entra no painel com os campos preenchidos', async () => {
    await abrir(rotas.login)
    const usuario = userEvent.setup()
    await usuario.type(screen.getByLabelText('E-mail'), 'ana@exemplo.com')
    await usuario.type(screen.getByLabelText('Senha'), 'abcd1234')
    await usuario.click(screen.getByRole('button', { name: 'Entrar' }))
    expect(
      await screen.findByRole('heading', { name: /^Olá/ }),
    ).toBeInTheDocument()
  })
})

describe('cadastro', () => {
  it('abre o painel do perfil escolhido', async () => {
    await abrir(rotas.registro)
    const usuario = userEvent.setup()
    await usuario.type(screen.getByLabelText('Nome completo'), 'Mariana Silva')
    await usuario.type(screen.getByLabelText('E-mail'), 'mariana@exemplo.com')
    await usuario.type(screen.getByLabelText('Senha'), 'abcd1234')
    await usuario.type(screen.getByLabelText('Confirmar senha'), 'abcd1234')
    await usuario.click(screen.getByRole('radio', { name: /Responsável/ }))
    await usuario.click(screen.getByRole('checkbox'))
    await usuario.click(screen.getByRole('button', { name: 'Criar conta' }))
    expect(
      await screen.findByRole('heading', { name: 'Olá, Mariana Silva!' }),
    ).toBeInTheDocument()
    // Os testes partem de um navegador que já viu o convite: a conta nova recebe outro.
    expect(
      await screen.findByRole('dialog', { name: 'Oi, eu sou o Capi!' }),
    ).toBeInTheDocument()
  })
})
