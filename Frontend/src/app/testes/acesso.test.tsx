import { screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, expect, it } from 'vitest'
import {
  erroDeEmail,
  erroDeSenhaNova,
} from '~/modules/autenticacao/domain/validacao'
import { rotas } from '~/shared/config/rotas'
import { abrir, tocar } from './apoio'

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

describe('links dos e-mails', () => {
  it('define a senha nova só quando as duas são iguais', async () => {
    await abrir(`${rotas.novaSenha}?token=abc`)
    const usuario = userEvent.setup()
    await usuario.type(screen.getByLabelText('Nova senha'), 'abcd1234')
    await usuario.type(screen.getByLabelText('Confirmar nova senha'), 'abcd123')
    await tocar('Salvar nova senha')
    expect(screen.getByLabelText('Confirmar nova senha')).toBeInvalid()
    await usuario.type(screen.getByLabelText('Confirmar nova senha'), '4')
    await tocar('Salvar nova senha')
    expect(screen.getByText('Senha nova criada')).toBeInTheDocument()
  })

  it('um link sem token oferece pedir outro', async () => {
    await abrir(rotas.novaSenha)
    expect(screen.queryByLabelText('Nova senha')).not.toBeInTheDocument()
    expect(
      screen.getByRole('link', { name: 'Pedir um novo link' }),
    ).toHaveAttribute('href', rotas.recuperar)
  })

  it('confirma o e-mail com um toque', async () => {
    await abrir(`${rotas.confirmarEmail}?token=abc`)
    await tocar('Confirmar meu e-mail')
    expect(screen.getByText('E-mail confirmado')).toBeInTheDocument()
  })
})
