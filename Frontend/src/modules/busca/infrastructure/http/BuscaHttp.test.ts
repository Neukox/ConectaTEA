import { describe, expect, it, vi } from 'vitest'
import type { ClienteHttp } from '~/shared/infrastructure/ClienteHttp'
import { emInstante } from '~/shared/lib/datas'
import { BuscaHttp } from './BuscaHttp'

const relogio = { hoje: () => '2026-12-25' }
const bruna = { id: '7', nome: 'Bruna Costa' }
const respostas: Record<string, unknown> = {
  '/criancas': [
    {
      ...bruna,
      profissionais: [{ nome: 'Davi Bruno', profissao: 'Psicólogo' }],
    },
    { id: '8', nome: 'Ivo Reis', profissionais: [] },
  ],
  '/sessoes': [
    {
      id: '1',
      crianca: bruna,
      profissional: { nome: 'Davi Bruno' },
      tipo: 'GRUPO',
      inicio: emInstante('2026-12-28', '10:00'),
    },
    {
      id: '2',
      crianca: { id: '8', nome: 'Ivo Reis' },
      profissional: { nome: 'Lia Prado' },
      tipo: 'AVALIACAO',
      inicio: emInstante('2026-12-29', '10:00'),
    },
  ],
  '/anotacoes': [],
  '/metas': [{ id: '5', titulo: 'Brincar', progresso: 40, crianca: bruna }],
  '/profissionais/me': { id: '1' },
  '/profissionais': { itens: [{ id: '1', nome: 'Eu', profissao: null }] },
}

function montar() {
  const ler = vi.fn(async (caminho: string) => respostas[caminho])
  const api = { ler } as unknown as ClienteHttp
  return { ler, busca: new BuscaHttp(api, relogio) }
}

describe('BuscaHttp', () => {
  it('a equipe acha a criança, a sessão e a meta, sem achar a si mesma', async () => {
    const { busca } = montar()

    expect(await busca.buscar('bru', 'profissional')).toMatchObject([
      { tipo: 'crianca', titulo: 'Bruna Costa' },
      {
        tipo: 'sessao',
        titulo: 'Grupo de habilidades com Bruna Costa',
        detalhe: '28/12/2026 às 10:00 · Davi Bruno',
      },
      { tipo: 'meta', detalhe: 'Bruna Costa · 40% concluído' },
    ])
  })

  it('a família procura só entre quem cuida das crianças dela', async () => {
    const { busca, ler } = montar()

    const achados = await busca.buscar('davi', 'responsavel')

    expect(achados).toMatchObject([
      { tipo: 'profissional', titulo: 'Davi Bruno', crianca: '7' },
      { tipo: 'sessao' },
      { tipo: 'meta' },
    ])
    expect(ler).not.toHaveBeenCalledWith('/profissionais', expect.anything())
  })
})
