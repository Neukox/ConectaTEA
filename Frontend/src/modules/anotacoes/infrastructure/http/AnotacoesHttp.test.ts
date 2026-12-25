import { describe, expect, it, vi } from 'vitest'
import type { ClienteHttp } from '~/shared/infrastructure/ClienteHttp'
import { emInstante } from '~/shared/lib/datas'
import { AnotacoesCompartilhadasHttp, AnotacoesHttp } from './AnotacoesHttp'

const relogio = { hoje: () => '2026-12-25' }
const membro = (usuarioId: string, nome: string, extras: object) => ({
  usuarioId,
  nome,
  parentesco: null,
  profissao: null,
  fotoUrl: null,
  ...extras,
})
const respostas: Record<string, unknown> = {
  '/anotacoes': [
    {
      id: '4',
      autor: {
        usuarioId: '1',
        nome: 'Lia Prado',
        profissao: 'Psicóloga',
        fotoUrl: null,
      },
      titulo: 'Bom dia',
      conteudo: 'Chegou tranquila.',
      temas: ['Rotina', 'Fala'],
      visibilidade: 'COMPARTILHADA',
      podeEditar: true,
      criadaEm: emInstante('2026-12-24', '14:30'),
      atualizadaEm: emInstante('2026-12-24', '15:00'),
    },
  ],
  '/anotacoes/4/versoes': [
    {
      numero: 1,
      titulo: 'Bom dia',
      conteudo: 'Chegou.',
      temas: [],
      motivo: 'Faltou detalhe',
      substituidaEm: emInstante('2026-12-24', '15:00'),
    },
  ],
  '/anotacoes/arquivo-proprio': [
    {
      id: '2',
      criancaNome: 'Bruna Costa',
      titulo: 'Despedida',
      conteudo: 'Última sessão.',
      temas: [],
      visibilidade: 'PRIVADA',
      criadaEm: emInstante('2025-11-20', '09:30'),
    },
  ],
  '/auth/me': { id: '1' },
  '/criancas/7/circulo': {
    membros: [
      membro('2', 'Rosa Costa', { parentesco: 'Mãe' }),
      membro('1', 'Lia Prado', { profissao: 'Psicóloga' }),
    ],
  },
}
const api = {
  ler: vi.fn(async (caminho: string) => respostas[caminho]),
  alterar: vi.fn(async () => ({ id: '9' })),
  enderecoDe: (caminho: string) => caminho,
} as unknown as ClienteHttp

describe('AnotacoesHttp', () => {
  it('mostra quando foi escrita e quem pode ler', async () => {
    const [anotacao] = await new AnotacoesHttp(api, relogio).listar('7')

    expect(anotacao).toMatchObject({
      autor: 'Lia Prado',
      area: 'Psicóloga',
      quando: 'Ontem  •  14:30',
      visibilidade: 'Compartilhada',
      texto: ['Chegou tranquila.'],
      temas: [{ nome: 'Rotina' }, { nome: 'Fala' }],
    })
  })

  it('começa os leitores pela própria pessoa', async () => {
    const leitores = await new AnotacoesHttp(api, relogio).listarLeitores('7')

    expect(leitores.map(({ nome }) => nome)).toEqual(['Você', 'Rosa, mãe'])
  })

  it('envia a criança, a sessão e a visibilidade', async () => {
    await new AnotacoesHttp(api, relogio).criar({
      crianca: '7',
      sessao: '3',
      titulo: 'Bom dia',
      conteudo: 'Chegou tranquila.',
      visibilidade: 'Privada',
    })

    expect(api.alterar).toHaveBeenCalledWith('POST', '/anotacoes', {
      criancaId: '7',
      sessaoId: '3',
      titulo: 'Bom dia',
      conteudo: 'Chegou tranquila.',
      visibilidade: 'PRIVADA',
    })
  })

  it('leva o motivo ao corrigir o que já foi compartilhado', async () => {
    await new AnotacoesHttp(api, relogio).editar('4', {
      titulo: 'Bom dia',
      conteudo: 'Chegou muito tranquila.',
      visibilidade: 'Compartilhada',
      motivo: 'Faltou detalhe',
    })

    expect(api.alterar).toHaveBeenCalledWith('PATCH', '/anotacoes/4', {
      titulo: 'Bom dia',
      conteudo: 'Chegou muito tranquila.',
      visibilidade: 'COMPARTILHADA',
      motivo: 'Faltou detalhe',
    })
  })

  it('mostra o que mudou e tudo o que a pessoa escreveu', async () => {
    const anotacoes = new AnotacoesHttp(api, relogio)

    expect(await anotacoes.listar('7')).toMatchObject([{ alterada: true }])
    expect(await anotacoes.listarVersoes('4')).toEqual([
      {
        numero: 1,
        titulo: 'Bom dia',
        texto: 'Chegou.',
        motivo: 'Faltou detalhe',
        trocadaEm: 'Ontem  •  15:00',
      },
    ])
    expect(await anotacoes.listarArquivo()).toMatchObject([
      {
        crianca: 'Bruna Costa',
        quando: '20/11/2025  •  09:30',
        visibilidade: 'Privada',
      },
    ])
  })

  it('dá à família o mês para o filtro de período', async () => {
    const familia = new AnotacoesCompartilhadasHttp(api, relogio)

    expect(await familia.listarCompartilhadas('7')).toMatchObject([
      { dia: 'Ontem', hora: '14:30', mes: '2026-12' },
    ])
  })
})
