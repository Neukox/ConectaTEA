import { act, fireEvent, render, screen, within } from '@testing-library/react'
import { MemoryRouter } from 'react-router'
import { vi } from 'vitest'
import { App } from '~/app/App'

const respiro = async () => {
  await vi.dynamicImportSettled()
  if (vi.isFakeTimers()) await vi.advanceTimersByTimeAsync(1)
  else await new Promise((pronto) => setTimeout(pronto, 0))
}

const carregando = () => screen.queryByText('Carregando') !== null

/**
 * Faz algo e espera os dados e as telas assentarem. O React só desenha ao sair de cada `act`, por
 * isso a espera é repetida.
 */
export async function agir(acao: () => unknown) {
  await act(async () => {
    await acao()
  })
  for (let i = 0; i < 4 || (i < 50 && carregando()); i++) await act(respiro)
}

/** Abre o app em um endereço e espera a tela carregar. */
export async function abrir(rota: string) {
  let app!: ReturnType<typeof render>
  await agir(() => {
    app = render(
      <MemoryRouter initialEntries={[rota]}>
        <App />
      </MemoryRouter>,
    )
  })
  return app
}

/** Toca no primeiro botão com esse nome. */
export const tocar = (
  nome: string | RegExp,
  dentro: HTMLElement = document.body,
) =>
  agir(() =>
    fireEvent.click(within(dentro).getAllByRole('button', { name: nome })[0]!),
  )

/** O aviso no rodapé, com o botão de desfazer. */
export const aviso = () => document.querySelector<HTMLElement>('[data-avisos]')!
