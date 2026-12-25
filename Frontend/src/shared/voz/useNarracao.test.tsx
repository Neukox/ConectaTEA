import { act, renderHook } from '@testing-library/react'
import { afterEach, beforeEach, expect, it, vi } from 'vitest'
import { useNarracao } from './useNarracao'

let audio: {
  onended: (() => void) | null
  currentTime: number
  play: ReturnType<typeof vi.fn>
}
const guardarAudio = (criado: typeof audio) => {
  audio = criado
}

beforeEach(() => {
  vi.useFakeTimers()
  vi.stubGlobal(
    'fetch',
    vi.fn(async () => ({
      ok: true,
      arrayBuffer: async () => new ArrayBuffer(8),
    })),
  )
  vi.stubGlobal(
    'Audio',
    class {
      onended = null
      currentTime = 0
      paused = false
      pause = vi.fn()
      play = vi.fn(async () => {})
      constructor() {
        guardarAudio(this)
      }
    },
  )
  URL.createObjectURL = () => 'blob:fala'
  URL.revokeObjectURL = () => {}
})
afterEach(() => {
  vi.useRealTimers()
  vi.unstubAllGlobals()
})
const passar = (ms: number) => act(() => vi.advanceTimersByTimeAsync(ms))

it('começa sozinha, acompanha as palavras, termina e repete', async () => {
  const { result } = renderHook(() =>
    useNarracao('Já viu tudo? Um toque marca todos como lidos.'),
  )
  expect(result.current.estado).toBe('esperando')
  await passar(500)
  expect(result.current.estado).toBe('falando')
  audio.currentTime = 1.2
  await passar(70)
  expect(result.current.palavras).toBeGreaterThanOrEqual(3)
  expect(result.current.palavras).toBeLessThan(9)

  act(() => result.current.alternarPausa())
  expect(result.current.estado).toBe('pausada')
  act(() => result.current.alternarPausa())

  act(() => audio.onended!())
  expect(result.current.estado).toBe('fim')
  expect(result.current.palavras).toBe(Infinity)

  act(() => result.current.repetir())
  await passar(100)
  expect(result.current.estado).toBe('falando')
})

it('mostra o texto inteiro quando a voz está desligada', () => {
  const { result } = renderHook(() =>
    useNarracao('Já viu tudo? Um toque marca todos como lidos.', {
      ligada: false,
    }),
  )
  expect(result.current).toMatchObject({ estado: 'muda', palavras: Infinity })
})
