import { ComCriancaEmFoco } from '~/modules/foco'
import { PainelDasMetas } from '../componentes/PainelDasMetas'

export function MetasResponsavel() {
  return (
    <ComCriancaEmFoco
      perfil='responsavel'
      titulo='Metas'
    >
      {(crianca) => (
        <PainelDasMetas
          crianca={crianca}
          perfil='responsavel'
        />
      )}
    </ComCriancaEmFoco>
  )
}
