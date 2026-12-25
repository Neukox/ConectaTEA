import { cleanup, fireEvent, render, screen } from '@testing-library/react'
import { afterEach, beforeEach, describe, expect, it } from 'vitest'
import { Raiz } from '~/app/Raiz'
import { licoes } from '~/modules/treinamento/presentation/conteudo/roteiros'
import { rotas } from '~/shared/config/rotas'
import { agir, tocar } from './apoio'

const abrirEm = async (endereco: string) => {
  window.history.replaceState(null, '', endereco)
  await agir(() => render(<Raiz />))
}
const aviso = () => screen.queryByRole('region', { name: 'Aviso de simulação' })

describe('Simulação para quem não tem conta', () => {
  beforeEach(() => localStorage.clear())
  afterEach(() => {
    cleanup()
    window.history.replaceState(null, '', '/')
  })

  it('abre pelo site, em outro endereço, com o Capi avisando que é fictício', async () => {
    await abrirEm(rotas.home)
    await tocar(/^Sou profissional/)
    expect(window.location.pathname).toBe('/simulacao/profissional')
    expect(aviso()).toBeInTheDocument()
    await tocar('Continuar')
    expect(screen.getByText(/^Este é um tour de simulação/)).toBeInTheDocument()
    await tocar('Pular')
    await tocar('Fazer a visita guiada')
    expect(
      screen.getByRole('dialog', {
        name: `Parte 1 de ${licoes.profissional.length}: ${licoes.profissional[0]!.titulo}`,
      }),
    ).toBeInTheDocument()
    await tocar('Encerrar visita')
    // Nada da visita fica no navegador de quem depois vai criar a conta.
    expect(localStorage).toHaveLength(0)
  })

  it('volta ao site ao sair', async () => {
    await abrirEm('/simulacao/responsavel')
    await tocar('Pular')
    await tocar('Explorar por conta própria')
    await agir(() =>
      fireEvent.click(
        screen.getAllByRole('button', { name: 'Criar conta' })[0]!,
      ),
    )
    expect(window.location.pathname).toBe(rotas.registro)
    expect(aviso()).not.toBeInTheDocument()
  })

  it('o app de verdade não mostra o aviso nem as lições fictícias', async () => {
    localStorage.setItem('conectatea.treino.visto.profissional', 'sim')
    await abrirEm(rotas.prof.dashboard)
    expect(aviso()).not.toBeInTheDocument()
    await tocar('Ajuda e treinamento')
    expect(screen.getByText('0 de 6 lições')).toBeInTheDocument()
  })
})
