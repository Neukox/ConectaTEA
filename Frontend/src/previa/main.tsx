import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { MemoryRouter } from 'react-router'
import { App } from '~/app/App'
import '~/app/estilos.css'
import { BarraDeRevisao } from './BarraDeRevisao'
import { HeroAlternativo } from './HeroAlternativo'
import { ROTA_DO_HERO_ALTERNATIVO, telas } from './telas'

const extras = [
  { path: ROTA_DO_HERO_ALTERNATIVO, element: <HeroAlternativo /> },
]

const inicial =
  telas.find((t) => `#${t.ancora}` === window.location.hash) ?? telas[0]!

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <MemoryRouter initialEntries={[inicial.rota]}>
      <App extras={extras} />
      <BarraDeRevisao />
    </MemoryRouter>
  </StrictMode>,
)
