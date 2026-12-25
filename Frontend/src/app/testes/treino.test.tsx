import { act, fireEvent, screen } from '@testing-library/react'
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import { licoes } from '~/modules/treinamento/presentation/conteudo/roteiros'
import { rotas } from '~/shared/config/rotas'
import { mudarPreferencias } from '~/shared/lib/preferencias'
import { abrir, agir } from './apoio'

const esperar = (ms: number) => act(() => vi.advanceTimersByTimeAsync(ms))

describe('Treinamento', () => {
  beforeEach(() => {
    vi.useFakeTimers()
    localStorage.clear()
  })
  afterEach(() => vi.useRealTimers())

  it('convida na primeira visita e não insiste depois de dispensado', async () => {
    const { unmount } = await abrir(rotas.resp.dashboard)
    await esperar(800)
    expect(
      screen.getByRole('dialog', { name: 'Oi, eu sou o Capi!' }),
    ).toBeInTheDocument()
    await agir(() =>
      fireEvent.click(screen.getByRole('button', { name: 'Pular' })),
    )
    await agir(() =>
      fireEvent.click(
        screen.getByRole('button', { name: 'Explorar por conta própria' }),
      ),
    )
    await esperar(800)
    unmount()
    await abrir(rotas.resp.dashboard)
    await esperar(800)
    expect(screen.queryByRole('dialog')).not.toBeInTheDocument()
  })

  it('apresenta o Capi e segue a visita guiada de uma parte para a outra', async () => {
    await abrir(rotas.prof.dashboard)
    await esperar(800)
    await agir(() =>
      fireEvent.click(screen.getByRole('button', { name: 'Continuar' })),
    )
    await agir(() =>
      fireEvent.click(screen.getByRole('button', { name: 'Pular' })),
    )
    await agir(() =>
      fireEvent.click(
        screen.getByRole('button', { name: 'Fazer a visita guiada' }),
      ),
    )
    const [primeira, segunda] = licoes.profissional.filter(
      (l) => !l.soNaSimulacao,
    )
    expect(
      screen.getByRole('dialog', { name: `Parte 1 de 6: ${primeira!.titulo}` }),
    ).toBeInTheDocument()
    await agir(() =>
      fireEvent.click(screen.getByRole('button', { name: 'Vamos' })),
    )
    const { passos } = primeira!
    for (const [i, p] of passos.entries()) {
      expect(screen.getByRole('dialog', { name: p.titulo })).toBeInTheDocument()
      await agir(() =>
        fireEvent.click(
          screen.getByRole('button', {
            name: i === passos.length - 1 ? 'Concluir' : 'Próximo',
          }),
        ),
      )
    }
    expect(
      screen.getByRole('dialog', { name: `Parte 2 de 6: ${segunda!.titulo}` }),
    ).toBeInTheDocument()
    expect(localStorage.getItem('conectatea.treino.feitas')).toBe('prof-inicio')
    await agir(() =>
      fireEvent.click(screen.getByRole('button', { name: 'Encerrar visita' })),
    )
    expect(screen.queryByRole('dialog')).not.toBeInTheDocument()
  })

  it('deixa desligar a voz e guarda a escolha', async () => {
    await abrir(rotas.resp.dashboard)
    await esperar(800)
    await agir(() =>
      fireEvent.click(screen.getByRole('button', { name: 'Voz do Capi' })),
    )
    expect(screen.getByRole('button', { name: 'Voz do Capi' })).toHaveAttribute(
      'aria-pressed',
      'false',
    )
    expect(
      screen.queryByRole('button', { name: 'Repetir' }),
    ).not.toBeInTheDocument()
    act(() => mudarPreferencias({ vozDoCapi: true }))
  })

  it('sai com Esc em qualquer passo', async () => {
    await abrir(rotas.prof.dashboard)
    await esperar(800)
    await agir(() =>
      fireEvent.click(screen.getByRole('button', { name: 'Pular' })),
    )
    await agir(() =>
      fireEvent.click(
        screen.getByRole('button', { name: 'Fazer a visita guiada' }),
      ),
    )
    await agir(() =>
      fireEvent.click(screen.getByRole('button', { name: 'Vamos' })),
    )
    await agir(() => fireEvent.keyDown(document, { key: 'Escape' }))
    expect(screen.queryByRole('dialog')).not.toBeInTheDocument()
  })

  it('todo passo aponta para um item que existe no código das telas', async () => {
    const fontes = Object.values(
      import.meta.glob<string>('/src/**/*.tsx', {
        query: '?raw',
        import: 'default',
        eager: true,
      }),
    ).join('\n')
    for (const { alvo } of [
      ...licoes.profissional,
      ...licoes.responsavel,
    ].flatMap((m) => m.passos))
      if (alvo)
        expect(fontes, alvo).toMatch(
          new RegExp(`(treino|data-treino)[^\\n]*['"]${alvo}['"]`),
        )
  })
})
