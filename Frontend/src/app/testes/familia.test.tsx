import { fireEvent, screen, within } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import { rotas } from '~/shared/config/rotas'
import { abrir, agir, tocar } from './apoio'

const cartao = (nome: string) => screen.getByRole('region', { name: nome })

describe('Acompanhamento da família', () => {
  it('chega às metas, ao progresso e às sessões pelo menu', async () => {
    await abrir(rotas.resp.dashboard)
    const menu = screen.getAllByRole('navigation', { name: 'Principal' })[0]!
    for (const [nome, rota] of [
      ['Metas', rotas.resp.metas],
      ['Progresso', rotas.resp.progresso],
      ['Sessões', rotas.resp.sessoes],
    ] as const)
      expect(within(menu).getByRole('link', { name: nome })).toHaveAttribute(
        'href',
        rota,
      )
  })

  it('vê o caminho de uma meta, sem poder mudar nada', async () => {
    await abrir(rotas.resp.metas)
    expect(
      screen.queryByRole('button', {
        name: /^(Somar|Pausar|Editar|Nova meta)/,
      }),
    ).toBeNull()

    await tocar('Ver detalhes de Rotina e autonomia')
    const detalhe = screen.getByRole('dialog', { name: 'Rotina e autonomia' })
    expect(detalhe).toHaveTextContent('Rafael Costa')
    expect(
      await within(detalhe).findByText('De 40% para 50%'),
    ).toBeInTheDocument()
  })

  it('lê o progresso com as palavras da família', async () => {
    await abrir(rotas.resp.progresso)
    expect(
      screen.getByRole('heading', { level: 1, name: 'Progresso do Lucas' }),
    ).toBeInTheDocument()
    expect(
      screen.getAllByRole('link', { name: /Metas ativas/ })[0],
    ).toHaveAttribute('href', rotas.resp.metas)
  })

  it('sabe quantas sessões já foram e qual é a próxima', async () => {
    await abrir(rotas.resp.sessoes)
    expect(cartao('Resumo das sessões')).toHaveTextContent('5Já aconteceram')
    expect(cartao('Próxima sessão')).toHaveTextContent('às 10:00')
    expect(screen.queryByRole('button', { name: 'Reagendar' })).toBeNull()
  })

  it('abre a sessão certa a partir da ficha da criança', async () => {
    await abrir(rotas.resp.crianca)
    const proximas = screen
      .getByRole('heading', { name: 'Próximas sessões' })
      .closest('section')!
    const link = within(proximas).getByRole('link', { name: /Rafael Costa/ })
    await abrir(link.getAttribute('href')!)
    expect(cartao('Detalhes da sessão')).toHaveTextContent('Rafael Costa')
    expect(cartao('Detalhes da sessão')).toHaveTextContent('19 de maio')
  })

  it('conta mais de uma coisa na mesma missão', async () => {
    await abrir(rotas.resp.missao)
    for (const texto of ['Pediu a banana.', 'Depois apontou para a água.']) {
      await agir(() =>
        fireEvent.change(screen.getByRole('textbox', { name: /Quer contar/ }), {
          target: { value: texto },
        }),
      )
      await tocar('Enviar recado')
    }
    const recados = screen.getByRole('list', { name: 'Recados da família' })
    expect(within(recados).getAllByRole('listitem')).toHaveLength(2)

    await tocar('Apagar recado: Pediu a banana.')
    await tocar('Apagar', screen.getByRole('dialog'))
    expect(recados).toHaveTextContent('Depois apontou para a água.')
    expect(recados).not.toHaveTextContent('Pediu a banana.')
  })
})
