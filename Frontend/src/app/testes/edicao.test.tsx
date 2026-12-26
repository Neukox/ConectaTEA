import { fireEvent, screen, waitFor, within } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import { fichaDe, rotas } from '~/shared/config/rotas'
import { abrir, agir, aviso, tocar } from './apoio'

const janela = (name: string | RegExp) => screen.getByRole('dialog', { name })

async function preencher(campos: Record<string, string>, dentro: HTMLElement) {
  await agir(() =>
    Object.entries(campos).forEach(([rotulo, value]) =>
      fireEvent.change(within(dentro).getByLabelText(rotulo), {
        target: { value },
      }),
    ),
  )
  await agir(() => fireEvent.submit(dentro.querySelector('form')!))
}

describe('Editar meta', () => {
  it('muda o texto e mantém o progresso', async () => {
    await abrir(rotas.prof.metas)
    await tocar('Editar Comunicação funcional')
    await preencher({ Meta: 'Pedir ajuda' }, janela('Editar meta'))
    expect(aviso()).toHaveTextContent('Meta atualizada.')
    await tocar('Somar 10% em Pedir ajuda')
    expect(aviso()).toHaveTextContent('80%')
  })
})

describe('Editar anotação', () => {
  const texto = 'O que você observou'

  async function criar(compartilhar: boolean) {
    await abrir(rotas.prof.anotacoes)
    await tocar('Nova anotação')
    const nova = janela('Nova anotação')
    if (compartilhar)
      await agir(() =>
        fireEvent.click(
          within(nova).getByRole('radio', { name: 'Compartilhada' }),
        ),
      )
    await preencher(
      { Título: 'Dia calmo', [texto]: 'Brincou com os blocos.' },
      nova,
    )
  }

  it('só deixa mudar o que a própria pessoa escreveu', async () => {
    await abrir(rotas.prof.anotacoes)
    expect(screen.queryByRole('button', { name: /^Editar:/ })).toBeNull()
  })

  it('apaga uma anotação privada depois de confirmar', async () => {
    await criar(false)
    await tocar('Editar: Dia calmo')
    await tocar('Apagar anotação')
    await tocar('Apagar', janela('Apagar esta anotação?'))
    expect(aviso()).toHaveTextContent('Anotação apagada.')
    expect(screen.queryByText('Dia calmo')).toBeNull()
  })

  it('pede o motivo para corrigir o que já foi compartilhado', async () => {
    await criar(true)
    await tocar('Editar: Dia calmo')
    const edicao = janela('Editar anotação')
    expect(within(edicao).getByLabelText('Motivo da correção')).toBeRequired()
  })

  it('apaga também o que já foi compartilhado', async () => {
    await criar(true)
    await tocar('Editar: Dia calmo')
    await tocar('Apagar anotação')
    expect(janela('Apagar esta anotação?')).toHaveTextContent(
      'some também para a família',
    )
    await tocar('Apagar', janela('Apagar esta anotação?'))
    expect(screen.queryByText('Dia calmo')).toBeNull()
  })

  it('torna privada sem pedir motivo e volta a compartilhar', async () => {
    const escolher = (visibilidade: string) =>
      agir(() =>
        fireEvent.click(
          within(janela('Editar anotação')).getByRole('radio', {
            name: visibilidade,
          }),
        ),
      )
    await criar(true)
    await tocar('Editar: Dia calmo')
    await escolher('Privada')
    expect(screen.queryByLabelText('Motivo da correção')).toBeNull()
    await preencher({}, janela('Editar anotação'))
    expect(aviso()).toHaveTextContent('Agora só você lê esta anotação.')

    await tocar('Editar: Dia calmo')
    await escolher('Compartilhada')
    await preencher({}, janela('Editar anotação'))
    expect(aviso()).toHaveTextContent('compartilhada com a família')
  })

  it('guarda o texto de antes da correção, com o motivo', async () => {
    await criar(true)
    expect(screen.queryByText('Ver versões anteriores')).toBeNull()
    await tocar('Editar: Dia calmo')
    await preencher(
      {
        [texto]: 'Brincou com os blocos e pediu mais.',
        'Motivo da correção': 'Faltou o pedido',
      },
      janela('Editar anotação'),
    )
    await tocar('Ver versões anteriores: Dia calmo')
    const versoes = janela('Versões anteriores')
    expect(
      await within(versoes).findByText('Brincou com os blocos.'),
    ).toBeInTheDocument()
    expect(versoes).toHaveTextContent('Faltou o pedido')
  })

  it('reúne o que a pessoa escreveu, de todas as crianças', async () => {
    await abrir(rotas.prof.arquivoDeAnotacoes)
    await agir(() =>
      fireEvent.change(screen.getByLabelText('Criança'), {
        target: { value: 'Helena Souza' },
      }),
    )
    expect(screen.getAllByRole('heading', { level: 2 })).toHaveLength(1)
    expect(
      screen.getByText('Encerramento do acompanhamento'),
    ).toBeInTheDocument()
  })
})

describe('Arquivar criança', () => {
  it('sai da lista, abre só para leitura e volta quando reativada', async () => {
    await abrir(fichaDe('profissional', 'lucas-silva'))
    await tocar('Editar informações da criança')
    await tocar('Arquivar criança')
    await preencher({ Motivo: 'Mudou de cidade' }, janela('Arquivar criança'))
    expect(screen.getByText('Esta ficha está arquivada')).toBeInTheDocument()
    expect(
      screen.queryByRole('button', { name: 'Editar informações da criança' }),
    ).toBeNull()

    await tocar('Reativar')
    await preencher({ Motivo: 'Voltou' }, janela('Reativar criança'))
    expect(screen.queryByText('Esta ficha está arquivada')).toBeNull()
  })
})

describe('Rede de profissionais', () => {
  it('pede, aceita e encontra pelo nome', async () => {
    await abrir(rotas.prof.rede)
    await tocar('Aceitar Juliana Mendes')
    expect(aviso()).toHaveTextContent('agora estão conectados')
    await tocar('Conectar com Fernanda Lima')
    expect(
      screen.getByRole('button', {
        name: 'Cancelar pedido para Fernanda Lima',
      }),
    ).toBeInTheDocument()

    const todos = screen.getByRole('region', { name: 'Todos os profissionais' })
    await agir(() =>
      fireEvent.change(within(todos).getByLabelText('Buscar profissional'), {
        target: { value: 'andre' },
      }),
    )
    await waitFor(() =>
      expect(within(todos).getAllByRole('heading', { level: 3 })).toHaveLength(
        1,
      ),
    )
  })
})

describe('Busca do topo', () => {
  it('procura em todos os assuntos e abre o resultado', async () => {
    await abrir(rotas.prof.dashboard)
    const campo = screen.getByRole('searchbox', {
      name: 'Buscar no ConectaTEA',
    })
    await agir(() => fireEvent.change(campo, { target: { value: 'lucas' } }))
    await agir(() => fireEvent.submit(campo.closest('form')!))
    for (const name of ['Crianças', 'Sessões', 'Metas'])
      expect(screen.getByRole('region', { name })).toBeInTheDocument()

    const criancas = screen.getByRole('region', { name: 'Crianças' })
    await agir(() => fireEvent.click(within(criancas).getByRole('link')))
    expect(
      screen.getByRole('heading', { name: /Lucas Silva/ }),
    ).toBeInTheDocument()
  })

  it('avisa quando nada combina', async () => {
    await abrir(`${rotas.resp.busca}?q=xyzw`)
    expect(screen.getByText('Nada encontrado para “xyzw”.')).toBeInTheDocument()
  })
})

describe('Escolher notificações', () => {
  it('a família desliga um assunto e a escolha fica guardada', async () => {
    await abrir(rotas.resp.configuracoes)
    const chave = () =>
      screen.getByRole('switch', { name: 'Metas e progresso' })
    expect(chave()).toBeChecked()
    await agir(() => fireEvent.click(chave()))
    expect(chave()).not.toBeChecked()
    expect(
      screen.getByRole('switch', { name: 'Sessões e atendimentos' }),
    ).toBeChecked()
  })
})

describe('Dados da família', () => {
  it('edita o telefone e guarda', async () => {
    await abrir(rotas.resp.configuracoes)
    expect(screen.getByText('E-mail confirmado')).toBeInTheDocument()
    await tocar('Editar perfil')
    const telefone = screen.getByLabelText('Telefone')
    await agir(() =>
      fireEvent.change(telefone, { target: { value: '(71) 90000-0000' } }),
    )
    await agir(() => fireEvent.submit(telefone.closest('form')!))
    expect(aviso()).toHaveTextContent('Dados atualizados.')
    expect(telefone).toHaveValue('(71) 90000-0000')
    expect(telefone).toHaveAttribute('readonly')
  })
})

describe('Encerrar a conta', () => {
  it('só libera depois de a pessoa escrever a palavra', async () => {
    await abrir(rotas.resp.configuracoes)
    await tocar('Encerrar minha conta')
    const pergunta = janela('Encerrar sua conta?')
    const confirmar = within(pergunta).getByRole('button', {
      name: 'Encerrar conta',
    })
    expect(confirmar).toBeDisabled()
    await preencher({ 'Digite ENCERRAR para confirmar': 'encerrar' }, pergunta)
    expect(aviso()).toHaveTextContent('Sua conta foi encerrada.')
  })
})
