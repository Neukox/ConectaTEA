import { fireEvent, screen, within } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import { lerMetas } from '~/modules/metas/domain/leituras'
import { lerEvolucao } from '~/modules/progresso/domain/lerEvolucao'
import { historicoDoLucas as historico } from '~/modules/progresso/infrastructure/demo/dados'
import { rotas } from '~/shared/config/rotas'
import { abrir, agir, tocar } from './apoio'

const texto = (l: ReturnType<typeof lerEvolucao>) =>
  l.flatMap((x) => x.frases.map((f) => f.texto)).join(' ')

describe('Interpretador de gráficos', () => {
  it('escreve a partir dos números recebidos, não de um texto fixo', async () => {
    const subiu = texto(lerEvolucao(historico, 'profissional', 'O Lucas'))
    const caiu = texto(
      lerEvolucao(
        {
          ...historico,
          habilidades: historico.habilidades.map((h) => ({
            ...h,
            valores: h.valores.toReversed(),
          })),
        },
        'profissional',
        'O Lucas',
      ),
    )
    expect(subiu).not.toBe(caiu)
    expect(
      texto(lerMetas({ 'Em andamento': 7, Concluída: 3, Pausada: 2 })),
    ).toMatch(/7/)
  })

  it('não diagnostica nem promete resultado', async () => {
    for (const perfil of ['profissional', 'responsavel'] as const)
      expect(texto(lerEvolucao(historico, perfil, 'O Lucas'))).not.toMatch(
        /diagn[óo]stico|vai conseguir|cura|grave/i,
      )
  })

  it.each([rotas.prof.progresso, rotas.resp.dashboard])(
    'abre a explicação em %s',
    async (rota) => {
      await abrir(rota)
      await tocar(/O que isso significa\?|Entender/)
      expect(
        within(screen.getByRole('dialog')).getByText(/não é um diagnóstico/),
      ).toBeVisible()
    },
  )
})

describe('Missão da semana', () => {
  it('registra o dia com um toque no painel e permite desfazer', async () => {
    await abrir(rotas.resp.dashboard)
    const hoje = () => screen.getByRole('group', { name: 'Como foi hoje?' })
    const conseguiu = () =>
      within(hoje()).getByRole('button', { name: 'Conseguiu' })
    await agir(() => fireEvent.click(conseguiu()))
    expect(conseguiu()).toHaveAttribute('aria-pressed', 'true')
    await tocar(
      'Desfazer',
      document.querySelector<HTMLElement>('[data-avisos]')!,
    )
    expect(conseguiu()).toHaveAttribute('aria-pressed', 'false')
  })

  it('troca a missão ativa e guarda a anterior', async () => {
    await abrir(rotas.prof.missoes)
    const antes = screen.getByRole('region', { name: 'Escolher o lanche' })
    expect(antes).toBeInTheDocument()
    await tocar('Nova missão')
    const janela = screen.getByRole('dialog', { name: 'Nova missão' })
    await tocar('Escrever do zero', janela)
    for (const [campo, valor] of [
      ['Atividade', 'Guardar os brinquedos'],
      ['Em que momento', 'Antes do banho'],
      ['Passo 1', 'Mostre a caixa.'],
      ['Por que ajuda', 'Marca o fim da brincadeira.'],
    ] as const)
      await agir(() =>
        fireEvent.change(within(janela).getByLabelText(campo), {
          target: { value: valor },
        }),
      )
    await agir(() => fireEvent.submit(janela.querySelector('form')!))
    expect(
      screen.getByRole('region', { name: 'Guardar os brinquedos' }),
    ).toBeInTheDocument()
    expect(screen.getByText('Escolher o lanche')).toBeInTheDocument()
  })
})

describe('Passaporte', () => {
  it('só mostra a quem recebe o que a família liberou', async () => {
    await abrir(`${rotas.passaporte}/K7F2-9QDM`)
    expect(
      screen.getByRole('heading', { name: 'Como eu me comunico' }),
    ).toBeInTheDocument()
    for (const escondido of [/amendoim/i, /Silva/, /Nível 1/, /14\/03/])
      expect(screen.queryByText(escondido)).not.toBeInTheDocument()
  })

  it('mostra os cuidados de saúde à equipe', async () => {
    await abrir(rotas.prof.crianca)
    await tocar('Ler o passaporte do Lucas')
    expect(
      within(screen.getByRole('dialog')).getByText('Alergia a amendoim'),
    ).toBeVisible()
  })

  it('avisa quando o acesso não existe mais', async () => {
    await abrir(`${rotas.passaporte}/NADA-0000`)
    expect(
      screen.getByRole('heading', {
        name: 'Este passaporte não está mais disponível',
      }),
    ).toBeInTheDocument()
    expect(screen.queryByText(/Lucas/)).not.toBeInTheDocument()
  })

  it('cria um link com prazo, mostra a página e encerra o acesso', async () => {
    await abrir(rotas.resp.passaporte)
    await tocar('Criar link para enviar')
    const janela = screen.getByRole('dialog', { name: 'Enviar passaporte' })
    expect(
      within(janela).getByText('Cuidados de saúde (não aparece)'),
    ).toBeInTheDocument()
    await tocar('Novo profissional', janela)
    await tocar('1 dia', janela)
    await tocar('Criar link', janela)
    const pronto = screen.getByRole('dialog', { name: 'Link criado!' })
    expect(within(pronto).getByText(/16 de maio de 2025/)).toBeInTheDocument()
    await tocar('Ver a página de quem recebe', pronto)
    expect(
      screen.getByRole('heading', { name: 'Oi, eu sou o Lucas!' }),
    ).toBeInTheDocument()
    await agir(() =>
      fireEvent.click(screen.getByRole('link', { name: 'Voltar para editar' })),
    )
    await tocar('Encerrar o acesso: Novo profissional')
    expect(screen.queryByText('Até 16 de maio de 2025')).not.toBeInTheDocument()
  })

  it('leva ao link um item que a família acrescenta', async () => {
    await abrir(rotas.resp.passaporte)
    await tocar('Adicionar em “O que me acalma”')
    const campo = screen.getByLabelText('Novo item em “O que me acalma”')
    await agir(() =>
      fireEvent.change(campo, { target: { value: 'Balançar na rede' } }),
    )
    await agir(() => fireEvent.submit(campo.closest('form')!))
    await tocar('Ver página')
    expect(screen.getByText('Balançar na rede')).toBeInTheDocument()
  })
})
