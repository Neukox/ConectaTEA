import { describe, expect, it, vi } from 'vitest'
import type { ClienteHttp } from '~/shared/infrastructure/ClienteHttp'
import {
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
    api.ler.mockResolvedValueOnce(completa).mockResolvedValueOnce({
      membros: [
        membro('PROFISSIONAL', { nome: 'Lia', profissao: 'Fonoaudióloga' }),
        membro('RESPONSAVEL_GESTOR', { nome: 'Ana', parentesco: 'Mãe' }),
      ],
    })
    const ficha = await new CriancasHttp(cliente, relogio).obterFicha('7')
    expect(ficha).toMatchObject({
      diagnostico: 'TEA - Nível 2',
      cidade: 'Salvador - BA',
      escola: '',
      podeEditar: false,
      responsaveis: [
        { nome: 'Ana', papel: 'Mãe  •  Responsável principal', telefone: '' },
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
