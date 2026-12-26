import { ComCriancaEmFoco } from '~/modules/foco'
import { PainelDoProgresso } from '../componentes/PainelDoProgresso'

export function ProgressoResponsavel() {
  return (
    <ComCriancaEmFoco
      perfil='responsavel'
      titulo='Progresso'
    >
      {(crianca) => (
        <PainelDoProgresso
          crianca={crianca}
          perfil='responsavel'
        />
      )}
    </ComCriancaEmFoco>
  )
}
