import { useState } from 'react'
import { MemoryRouter } from 'react-router'
import { App } from '~/app/App'
import { ContextoDaSimulacao } from '~/shared/application/simulacao'
import { painelDe } from '~/shared/config/rotas'
import type { Perfil } from '~/shared/domain/perfil'
import { BarraDeRevisao } from './BarraDeRevisao'
import { HeroAlternativo } from './HeroAlternativo'
import { ROTA_DO_HERO_ALTERNATIVO, telas } from './telas'

const extras = [
  { path: ROTA_DO_HERO_ALTERNATIVO, element: <HeroAlternativo /> },
]

const inicial =
  telas.find((t) => `#${t.ancora}` === window.location.hash) ?? telas[0]!

/** A prévia não muda de endereço, por isso a simulação abre e fecha só na memória. */
export function Previa() {
  const [{ ativa, rota }, mudar] = useState({
    ativa: false,
    rota: inicial.rota,
  })
  const [simulacao] = useState(() => ({
    abrir: (perfil: Perfil) => mudar({ ativa: true, rota: painelDe[perfil] }),
    sair: (destino: string) => mudar({ ativa: false, rota: destino }),
  }))
  return (
    <ContextoDaSimulacao value={{ ativa, ...simulacao }}>
      <MemoryRouter
        key={String(ativa)}
        initialEntries={[rota]}
      >
        <App extras={extras} />
        <BarraDeRevisao />
      </MemoryRouter>
    </ContextoDaSimulacao>
  )
}
