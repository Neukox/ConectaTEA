import { cleanup, screen } from '@testing-library/react'
import { describe, expect, it, vi } from 'vitest'
import { FalhaDoServidor } from '~/shared/application/FalhaDoServidor'
import { painelDe } from '~/shared/config/rotas'
import type { Perfil } from '~/shared/domain/perfil'
import { extras, menus } from '~/shared/layout/menus'
import { ProgressoDemo } from '~/modules/progresso/infrastructure/demo/ProgressoDemo'
import { abrir } from './apoio'

const outro: Record<Perfil, Perfil> = {
  profissional: 'responsavel',
  responsavel: 'profissional',
}

/** Endereços do app para onde a tela aberta leva. */
const linksDaTela = () =>
  [...document.querySelectorAll<HTMLAnchorElement>('a[href^="/"]')].map((a) =>
    a.getAttribute('href')!,
  )

describe('Endereços das áreas', () => {
  it.each(['profissional', 'responsavel'] as const)(
    'abre tudo o que os menus e os links do perfil %s alcançam',
    async (perfil) => {
      const area = painelDe[perfil]
      const fila = [...menus[perfil], ...extras[perfil]].map((i) => i.para)
      const vistos = new Set<string>()
      const quebrados: string[] = []
      while (fila.length) {
        const endereco = fila.shift()!
        // Só o caminho decide a tela; os filtros do endereço são conferidos nos testes de fluxo.
        const caminho = endereco.split(/[?#]/)[0]!
        if (vistos.has(caminho)) continue
        vistos.add(caminho)
        await abrir(endereco)
        const titulo = screen.getByRole('heading', { level: 1 }).textContent
        if (/Não (encontramos|conseguimos)|não está disponível/.test(titulo))
          quebrados.push(`${endereco}: ${titulo}`)
        const links = linksDaTela()
        quebrados.push(
          ...links.filter((l) => l.startsWith(painelDe[outro[perfil]])),
        )
        fila.push(...links.filter((l) => l.startsWith(area)))
        cleanup()
      }
      expect(quebrados).toEqual([])
      expect(vistos.size).toBeGreaterThan(menus[perfil].length)
    },
    30_000,
  )

  it('abre o painel da família mesmo se a explicação do progresso falhar', async () => {
    const calado = vi.spyOn(console, 'error').mockImplementation(() => {})
    const falha = vi
      .spyOn(ProgressoDemo.prototype, 'obterMesAtual')
      .mockRejectedValue(new FalhaDoServidor(404, 'NOT_FOUND', 'Não existe'))
    await abrir(painelDe.responsavel)
    expect(
      await screen.findByRole(
        'heading',
        { level: 1, name: /Olá/ },
        { timeout: 4000 },
      ),
    ).toBeVisible()
    falha.mockRestore()
    calado.mockRestore()
  })
})
