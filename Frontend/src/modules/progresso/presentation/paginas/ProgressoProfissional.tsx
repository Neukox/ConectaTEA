import { ComCriancaEmFoco } from '~/modules/foco'
import { PainelDoProgresso } from '../componentes/PainelDoProgresso'

export function ProgressoProfissional() {
  return (
    <ComCriancaEmFoco
      perfil='profissional'
      titulo='Progresso'
    >
      {(crianca) => (
        <PainelDoProgresso
          crianca={crianca}
          perfil='profissional'
        />
      )}
    </ComCriancaEmFoco>
  )
}
