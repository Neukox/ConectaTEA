import { act, fireEvent, screen, within } from '@testing-library/react'
import { beforeEach, describe, expect, it, vi } from 'vitest'
import { VinculosDemo } from '~/modules/vinculos/infrastructure/demo/VinculosDemo'
import { FalhaDoServidor } from '~/shared/application/FalhaDoServidor'
import { rotas } from '~/shared/config/rotas'
import { mudarPreferencias } from '~/shared/lib/preferencias'
import { abrir, agir, aviso, tocar } from './apoio'

const linhas = () =>
  within(screen.getByRole('table', { name: 'Sessões' })).getAllByRole(
    'button',
    {
      name: /^Ver sessão de/,
    },
  )

describe('Sessões', () => {
  beforeEach(async () => {
    await abrir(rotas.prof.sessoes)
  })

  it('registra uma sessão em três passos e a tira das próximas', async () => {
    const antes = linhas().length
    await agir(() => fireEvent.click(linhas()[0]!))
    await tocar('Registrar sessão')
    const janela = screen.getByRole('dialog', { name: 'Como foi?' })
    expect(
      within(janela).getByRole('button', { name: 'Continuar' }),
    ).toBeDisabled()
    await tocar('Bem', janela)
    await tocar('Continuar', janela)
    const objetivos = within(janela).getByRole('group', {
      name: 'Objetivos trabalhados',
    })
    await agir(() =>
      fireEvent.click(within(objetivos).getAllByRole('button')[0]!),
    )
    await tocar('Continuar', janela)
    await tocar('Concluir registro', janela)
    expect(
      screen.getByRole('dialog', { name: 'Sessão registrada!' }),
    ).toBeInTheDocument()
    expect(
      screen.getByText(/1 de \d objetivos trabalhados/),
    ).toBeInTheDocument()
    await tocar('Voltar às sessões')
    expect(linhas()).toHaveLength(antes - 1)
  })

  it('devolve a sessão cancelada quando a pessoa desfaz', async () => {
    const antes = linhas().length
    await agir(() => fireEvent.click(linhas()[0]!))
    await tocar('Cancelar')
    expect(linhas()).toHaveLength(antes - 1)
    await tocar('Desfazer', aviso())
    expect(linhas()).toHaveLength(antes)
  })

  it('coloca uma sessão nova na agenda', async () => {
    const antes = linhas().length
    await tocar('Nova sessão')
    await agir(() =>
      fireEvent.submit(
        screen
          .getByRole('dialog', { name: 'Nova sessão' })
          .querySelector('form')!,
      ),
    )
    expect(linhas()).toHaveLength(antes + 1)
    expect(aviso()).toHaveTextContent(/agendada/)
  })
})

describe('Metas', () => {
  it('soma 10% e permite desfazer', async () => {
    await abrir(rotas.prof.metas)
    await tocar('Somar 10% em Comunicação funcional')
    expect(aviso()).toHaveTextContent('80%')
    await tocar('Desfazer', aviso())
    // Se o desfazer falhasse, o segundo toque levaria a 90%.
    await tocar('Somar 10% em Comunicação funcional')
    expect(aviso()).toHaveTextContent('80%')
  })
})

describe('Anotações', () => {
  it('nasce privada e avisa quem vai ler antes de salvar', async () => {
    await abrir(rotas.prof.anotacoes)
    await tocar('Nova anotação')
    const janela = screen.getByRole('dialog', { name: 'Nova anotação' })
    expect(within(janela).getByRole('radio', { name: 'Privada' })).toBeChecked()
    expect(
      within(janela).getByText('Só você consegue ler esta anotação.'),
    ).toBeInTheDocument()
    await agir(() =>
      fireEvent.click(
        within(janela).getByRole('radio', { name: 'Compartilhada' }),
      ),
    )
    expect(
      within(janela).queryByText('Só você consegue ler esta anotação.'),
    ).not.toBeInTheDocument()
  })
})

describe('Vínculo', () => {
  it('só vincula depois que a pessoa autoriza', async () => {
    await abrir(rotas.resp.vincular)
    const form = screen.getByRole('main').querySelector('form')!
    await agir(() => fireEvent.submit(form))
    expect(screen.queryByRole('dialog')).not.toBeInTheDocument()
    await agir(() => fireEvent.click(screen.getByRole('checkbox')))
    await agir(() => fireEvent.submit(form))
    expect(screen.getByRole('dialog')).toBeInTheDocument()
  })

  it('sem o e-mail confirmado, mostra a saída e confere de novo', async () => {
    const conferir = vi
      .spyOn(VinculosDemo.prototype, 'conferir')
      .mockRejectedValueOnce(
        new FalhaDoServidor(409, 'EMAIL_NOT_CONFIRMED', 'Confirme seu e-mail'),
      )
    await abrir(rotas.resp.vincular)
    expect(
      screen.getByRole('link', { name: 'Pedir um novo link' }),
    ).toHaveAttribute('href', rotas.confirmarEmail)
    await tocar('Já confirmei')
    expect(
      screen.getByText('Código válido! Criança encontrada.'),
    ).toBeInTheDocument()
    conferir.mockRestore()
  })
})

describe('Configurações da família', () => {
  it('abre pelo menu do perfil', async () => {
    await abrir(rotas.resp.dashboard)
    await tocar(/Responsável/)
    await agir(() =>
      fireEvent.click(screen.getByRole('link', { name: 'Configurações' })),
    )
    expect(
      screen.getByRole('heading', { level: 1, name: 'Configurações' }),
    ).toBeInTheDocument()
    await tocar('Alterar senha')
    expect(screen.getByRole('dialog')).toBeInTheDocument()
  })
})

describe('Preferências', () => {
  it('marca a página quando a pessoa reduz o movimento', async () => {
    act(() => mudarPreferencias({ menosMovimento: true }))
    expect(document.documentElement).toHaveAttribute('data-menos-movimento')
    act(() => mudarPreferencias({ menosMovimento: false }))
    expect(document.documentElement).not.toHaveAttribute('data-menos-movimento')
  })
})
