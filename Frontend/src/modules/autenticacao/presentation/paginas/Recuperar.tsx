import { useTitulo } from '~/shared/lib/useTitulo'
import { useLinksPorEmail } from '../../application/useAcesso'
import { PedirLink } from '../componentes/PedirLink'
import { QuadroPorEmail } from '../componentes/QuadroPorEmail'

export function Recuperar() {
  useTitulo('Recuperar senha')
  const { pedirNovaSenha } = useLinksPorEmail()

  return (
    <QuadroPorEmail
      titulo={['Recuperar', 'senha']}
      explicacao={[
        'Sem problemas! Informe o e-mail da sua conta',
        'que enviaremos as instruções para você redefinir',
        'sua senha de forma segura.',
      ]}
      recado={[
        'O Capi já está preparando',
        'suas instruções para você',
        'acessar sua conta novamente',
        'de forma segura e tranquila.',
      ]}
    >
      <PedirLink aoPedir={pedirNovaSenha} />
    </QuadroPorEmail>
  )
}
