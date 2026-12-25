import { fireEvent, screen, within } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import { rotas } from '~/shared/config/rotas'
import { abrir, agir, aviso, tocar } from './apoio'

const preencher = (campo: string, valor: string) =>
  agir(() =>
    fireEvent.change(within(screen.getByRole('dialog')).getByLabelText(campo), {
      target: { value: valor },
    }),
  )
const enviar = () =>
  agir(() =>
    fireEvent.submit(screen.getByRole('dialog').querySelector('form')!),
  )

describe('Crianças', () => {
  it('cadastra pela data de nascimento e calcula a idade', async () => {
    await abrir(rotas.prof.criancas)
    await tocar('Nova criança')
    await preencher('Nome', 'Bruna Costa')
    await preencher('Data de nascimento', '2019-03-10')
    await enviar()
    const cartao = screen.getByRole('region', { name: 'Bruna Costa' })
    expect(within(cartao).getByText(/6 anos, 2 meses/)).toBeInTheDocument()
  })

  it('a mudança no cadastro aparece na ficha', async () => {
    await abrir(rotas.prof.crianca)
    await tocar('Editar perfil')
    await preencher('Cidade', 'Salvador')
    await preencher('Estado (sigla)', 'ba')
    await enviar()
    expect(screen.getAllByText('Salvador - BA')).not.toHaveLength(0)
  })

  it('mudar a situação pede o motivo', async () => {
    await abrir(rotas.prof.crianca)
    await tocar('Editar perfil')
    expect(screen.queryByLabelText(/^Motivo/)).not.toBeInTheDocument()
    await preencher('Situação do acompanhamento', 'Pausado')
    expect(screen.getByLabelText(/^Motivo/)).toBeRequired()
  })
})

describe('Círculo de cuidado', () => {
  it('convida pela ficha e mostra o código', async () => {
    await abrir(rotas.prof.crianca)
    await tocar('Adicionar responsável')
    await enviar()
    expect(screen.getByText(/^CTEA-/)).toBeInTheDocument()
    await tocar('Ver quem está no círculo')
    expect(screen.getByText('Convites sem resposta')).toBeInTheDocument()
  })

  it('confirma antes de remover alguém', async () => {
    await abrir(rotas.resp.crianca)
    await tocar('Ver e convidar pessoas do círculo de cuidado')
    await tocar('Remover Rafael Costa')
    await tocar('Remover')
    expect(aviso()).toHaveTextContent('Rafael Costa saiu do círculo.')
    expect(
      within(screen.getByRole('dialog')).queryByText('Rafael Costa'),
    ).not.toBeInTheDocument()
  })
})

describe('Convite por e-mail', () => {
  it('leva o código para a tela de vínculo', async () => {
    await abrir(`${rotas.convite}?codigo=ctea-aaaa-1111`)
    expect(screen.getByLabelText(/^Digite o código/)).toHaveValue(
      'CTEA-AAAA-1111',
    )
  })
})
