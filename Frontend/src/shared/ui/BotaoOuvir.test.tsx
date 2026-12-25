import { act, fireEvent, render, screen } from '@testing-library/react'
import { afterEach, beforeEach, expect, it, vi } from 'vitest'
import { useVoz } from '~/shared/voz'
import { BotaoOuvir } from './BotaoOuvir'

function Exemplo({ texto }: { texto: string }) {
  return (
    <BotaoOuvir
      voz={useVoz()}
      texto={texto}
    />
  )
}
// O site tem um único tocador, criado na primeira fala.
const audios: Array<{
  onended: (() => void) | null
  pause: ReturnType<typeof vi.fn>
}> = []
const tocar = async (nome: string) => {
  await act(async () => {
    fireEvent.click(screen.getByRole('button', { name: nome }))
    await new Promise((r) => setTimeout(r, 10))
  })
}

beforeEach(() => {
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
      pause = vi.fn()
      play = vi.fn(async () => {})
      constructor() {
        audios.push(this)
      }
    },
  )
  URL.createObjectURL = () => 'blob:fala'
  URL.revokeObjectURL = () => {}
})
afterEach(() => vi.unstubAllGlobals())

it('mostra Parar enquanto o som toca e oferece Repetir quando termina', async () => {
  render(<Exemplo texto='Está vendo este botão?' />)
  await tocar('Ouvir')
  expect(audios).toHaveLength(1)
  expect(screen.getByRole('button', { name: 'Parar' })).toBeInTheDocument()
  act(() => audios[0]!.onended!())
  expect(screen.getByRole('button', { name: 'Repetir' })).toBeInTheDocument()
})

it('silencia ao tocar em Parar', async () => {
  render(<Exemplo texto='Está vendo este botão?' />)
  await tocar('Ouvir')
  await tocar('Parar')
  expect(audios[0]!.pause).toHaveBeenCalled()
  expect(screen.getByRole('button', { name: 'Repetir' })).toBeInTheDocument()
})

it('não trava o botão quando o aparelho não consegue falar um texto novo', async () => {
  render(<Exemplo texto='Texto escrito agora pela pessoa.' />)
  await tocar('Ouvir')
  expect(
    screen.queryByRole('button', { name: 'Parar' }),
  ).not.toBeInTheDocument()
  expect(screen.getByRole('button', { name: 'Repetir' })).toBeInTheDocument()
})
