import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { Raiz } from '~/app/Raiz'
import '~/app/estilos.css'

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <Raiz />
  </StrictMode>,
)
