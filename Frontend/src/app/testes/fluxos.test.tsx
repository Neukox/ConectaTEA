import { act, fireEvent, screen, within } from '@testing-library/react'
import { beforeEach, describe, expect, it, vi } from 'vitest'
import { AcessoDemo } from '~/modules/autenticacao/infrastructure/demo/AcessoDemo'
import { AvisosDemo } from '~/modules/configuracoes/infrastructure/demo/AvisosDemo'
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
    const emailPendente = new FalhaDoServidor(
      409,
      'EMAIL_NOT_CONFIRMED',
      'Confirme seu e-mail',
    )
    const conferir = vi
      .spyOn(VinculosDemo.prototype, 'conferir')
      .mockRejectedValueOnce(emailPendente)
      .mockRejectedValueOnce(emailPendente)
    const pedirLink = vi.spyOn(AcessoDemo.prototype, 'pedirConfirmacaoDeEmail')
    await abrir(rotas.resp.vincular)
    await tocar('Já confirmei')
    expect(
      screen.getByText('Este e-mail ainda não foi confirmado.'),
    ).toBeInTheDocument()
    await tocar('Enviar novo link')
    expect(pedirLink).toHaveBeenCalledWith('mariana.silva@exemplo.com')
    pedirLink.mockRestore()
    await tocar('Já confirmei')
    expect(
      screen.getByText('Código válido! Criança encontrada.'),
    ).toBeInTheDocument()
    conferir.mockRestore()
  })
})

describe('Convite repetido', () => {
  it('troca o convite sem resposta por um novo na mesma janela', async () => {
    const convidar = async (email: string) => {
      const campo = screen.getByLabelText(/^E-mail da pessoa/)
      await agir(() => fireEvent.change(campo, { target: { value: email } }))
      await agir(() => fireEvent.submit(campo.closest('form')!))
    }
    await abrir(rotas.resp.crianca)
    await tocar(/círculo/i)
    await tocar('Convidar pessoa')
    await convidar('ana@exemplo.com')
    await tocar('Ver quem está no círculo')
    await tocar('Convidar pessoa')
    await convidar('Ana@Exemplo.com')
    expect(screen.getByText('ana@exemplo.com já tem um convite')).toBeVisible()
    await tocar('Cancelar o antigo e criar outro')
    expect(screen.getByText('Código do convite')).toBeVisible()
    await tocar('Ver quem está no círculo')
    expect(screen.getAllByRole('button', { name: 'Cancelar' })).toHaveLength(1)
  })
})

describe('Configurações', () => {
  it('abre mesmo quando as notificações falham', async () => {
    const obter = vi
      .spyOn(AvisosDemo.prototype, 'obter')
      .mockRejectedValueOnce(new FalhaDoServidor(404, 'NOT_FOUND', ''))
    await abrir(rotas.prof.configuracoes)
    expect(
      screen.getByText(/Não deu para abrir as suas notificações/),
    ).toBeInTheDocument()
    await tocar('Tentar de novo')
    expect(
      screen.getByRole('switch', { name: 'Metas e progresso' }),
    ).toBeInTheDocument()
    obter.mockRestore()
  })
})

describe('Configurações da família', () => {
  it('abre pelo menu do perfil', async () => {
    await abrir(rotas.resp.dashboard)
    await tocar(/Responsável/)
    await agir(() =>
      fireEvent.click(
        within(document.getElementById('menu-usuario')!).getByRole('link', {
          name: 'Configurações',
        }),
      ),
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
