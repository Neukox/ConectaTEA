import { describe, expect, it, vi } from 'vitest'
import type { ClienteHttp } from '~/shared/infrastructure/ClienteHttp'
import { emInstante } from '~/shared/lib/datas'
import {
  ArquivoHttp,
  CadastroHttp,
  CriancasDaFamiliaHttp,
  CriancasHttp,
} from './CriancasHttp'

const relogio = { hoje: () => '2026-12-25' }
const resumo = {
  id: '7',
  nome: 'Bruna Costa',
  dataNascimento: '2019-03-10',
  fotoUrl: '/api/fotos/9',
  status: 'PENDENTE_CLASSIFICACAO',
  areasApoio: ['Autonomia'],
  metasAtivas: 1,
  metasTotal: 3,
  proximaSessao: null,
  profissionais: [{ nome: 'Lia Prado', profissao: null }],
  ultimaAtividadeEm: null,
}
const completa = {
  ...resumo,
  genero: 'Feminino',
  diagnostico: 'TEA',
  nivelSuporte: 2,
  observacoes: null,
  escola: null,
  escolaridade: null,
  cidade: 'Salvador',
  uf: 'BA',
  interesses: ['música', 'água'],
  podeEditar: false,
  arquivada: false,
}
const membro = (papel: string, extras: object) => ({
  nome: 'Alguém',
  papel,
  parentesco: null,
  telefone: null,
  profissao: null,
  fotoUrl: null,
  ...extras,
})

function montar() {
  const api = {
    ler: vi.fn(),
    alterar: vi.fn(),
    enderecoDe: (caminho: string) => `https://api.exemplo${caminho}`,
  }
  return { api, cliente: api as unknown as ClienteHttp }
}

describe('CriancasHttp', () => {
  it('traduz a lista da equipe', async () => {
    const { api, cliente } = montar()
    api.ler.mockResolvedValueOnce([resumo])
    const [crianca] = await new CriancasHttp(cliente, relogio).listar()
    expect(crianca).toMatchObject({
      id: '7',
      idade: '7 anos, 9 meses',
      status: 'Em avaliação',
      proxima: null,
      foto: 'https://api.exemplo/api/fotos/9',
    })
  })

  it('monta a ficha com o círculo, começando o ciclo pela família', async () => {
    const { api, cliente } = montar()
    const respostas: Record<string, unknown> = {
      '/criancas/7': completa,
      '/criancas/7/circulo': {
        membros: [
          membro('PROFISSIONAL', { nome: 'Lia', profissao: 'Fonoaudióloga' }),
          membro('RESPONSAVEL_GESTOR', { nome: 'Ana', parentesco: 'Mãe' }),
        ],
      },
      '/sessoes': [
        {
          id: '1',
          profissional: { nome: 'Lia', profissao: null, fotoUrl: null },
          inicio: emInstante('2026-12-28', '10:00'),
          duracao: 50,
          tipo: 'GRUPO',
          modalidade: 'PRESENCIAL',
          local: null,
        },
      ],
      '/atividades': [
        {
          id: '2',
          tipo: 'ANOTACAO_CRIADA',
          titulo: 'Bom dia',
          resumo: null,
          data: emInstante('2026-12-25', '09:00'),
          ator: null,
          recurso: { tipo: 'ANOTACAO', id: '3' },
        },
      ],
    }
    api.ler.mockImplementation(async (caminho: string) => respostas[caminho])
    const ficha = await new CriancasHttp(cliente, relogio).obterFicha('7')
    expect(ficha).toMatchObject({
      diagnostico: 'TEA - Nível 2',
      cidade: 'Salvador - BA',
      escola: '',
      podeEditar: false,
      responsaveis: [
        { nome: 'Ana', papel: 'Mãe  •  Responsável principal', telefone: '' },
      ],
      sessoes: [
        { hora: '10:00', data: 'Seg, 28/12', tipo: 'Grupo de habilidades' },
      ],
      atividades: [
        {
          tipo: 'anotacao',
          titulo: ['Nova anotação compartilhada'],
          nota: 'Bom dia',
          quando: 'Hoje  •  09:00',
        },
      ],
    })
    expect(ficha.cuidado.map(({ nome, area }) => [nome, area])).toEqual([
      ['Ana', 'familia'],
      ['Lia', 'fonoaudiologia'],
    ])
  })

  it('a família lê a mesma criança sem a lista de responsáveis', async () => {
    const { api, cliente } = montar()
    api.ler.mockResolvedValueOnce([resumo])
    const [crianca] = await new CriancasDaFamiliaHttp(cliente, relogio).listar()
    expect(crianca).toMatchObject({
      atualizacao: null,
      profissionais: [['Lia Prado', 'Profissional']],
    })
  })

  it('na ficha arquivada, só o gestor da família pode reativar', async () => {
    const { api, cliente } = montar()
    const respostas = (souGestor: boolean): Record<string, unknown> => ({
      '/criancas/7': { ...completa, arquivada: true },
      '/criancas/7/circulo': {
        souGestor,
        membros: [membro('RESPONSAVEL_GESTOR', {})],
      },
      '/sessoes': [],
      '/atividades': [],
    })
    api.ler.mockImplementation(async (c: string) => respostas(true)[c])
    expect(
      await new CriancasDaFamiliaHttp(cliente, relogio).obterFicha('7'),
    ).toMatchObject({ arquivada: true, podeReativar: true })

    api.ler.mockImplementation(async (c: string) => respostas(false)[c])
    expect(
      await new CriancasHttp(cliente, relogio).obterFicha('7'),
    ).toMatchObject({ arquivada: true, podeReativar: false })
  })

  it('arquiva com o motivo e lista as arquivadas', async () => {
    const { api, cliente } = montar()
    api.ler.mockResolvedValueOnce([resumo])
    const arquivo = new ArquivoHttp(cliente, relogio)

    await arquivo.arquivar('7', 'Mudou de cidade')
    expect(api.alterar).toHaveBeenCalledWith(
      'PATCH',
      '/criancas/7/arquivamento',
      { arquivada: true, motivo: 'Mudou de cidade' },
    )
    expect(await arquivo.listar()).toMatchObject([
      { id: '7', idade: '7 anos, 9 meses' },
    ])
    expect(api.ler).toHaveBeenCalledWith('/criancas', { arquivadas: true })
  })

  it('envia só o que mudou, com vazio apagando o valor', async () => {
    const { api, cliente } = montar()
    await new CadastroHttp(cliente).salvar('7', {
      campos: { nivel: '3', escola: '' },
      situacao: { status: 'Pausado', motivo: 'Férias' },
    })
    expect(api.alterar.mock.calls).toEqual([
      ['PATCH', '/criancas/7', { nivelSuporte: 3, escola: null }],
      ['PATCH', '/criancas/7/status', { status: 'PAUSADO', motivo: 'Férias' }],
    ])
  })
})
