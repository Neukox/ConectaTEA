import { MailCheck } from 'lucide-react'
import { useState } from 'react'
import { useSearchParams } from 'react-router'
import { rotas } from '~/shared/config/rotas'
import { useTitulo } from '~/shared/lib/useTitulo'
import { Botao, BotaoLink } from '~/shared/ui'
import { useLinksPorEmail } from '../../application/useAcesso'
import { ConfirmacaoFeita } from '../componentes/ConfirmacaoFeita'
import { PedirLink } from '../componentes/PedirLink'
import { QuadroPorEmail } from '../componentes/QuadroPorEmail'

const recado = [
  'Que bom ter você aqui!',
  'Com o e-mail confirmado,',
  'a sua conta fica',
  'mais protegida.',
]

/** Aberta pelo link enviado no cadastro. Sem o link, serve para pedir outro. */
export function ConfirmarEmail() {
  useTitulo('Confirmar e-mail')
  const token = useSearchParams()[0].get('token')
  const { pedirConfirmacaoDeEmail } = useLinksPorEmail()

  if (token) return <ComLink token={token} />
  return (
    <QuadroPorEmail
      titulo={['Confirmar', 'e-mail']}
      explicacao={[
        'Informe o e-mail da sua conta e enviaremos',
        'um novo link de confirmação.',
      ]}
      recado={recado}
    >
      <PedirLink aoPedir={pedirConfirmacaoDeEmail} />
    </QuadroPorEmail>
  )
}

/** A confirmação espera um toque: o link vale uma vez, e alguns e-mails abrem links sozinhos. */
function ComLink({ token }: { token: string }) {
  const { confirmarEmail, ocupado } = useLinksPorEmail()
  const [confirmado, setConfirmado] = useState(false)
  return (
    <QuadroPorEmail
      titulo={['Confirmar', 'e-mail']}
      explicacao={[
        'Toque no botão para confirmar que este',
        'endereço de e-mail é seu.',
      ]}
      recado={recado}
    >
      {confirmado ? (
        <ConfirmacaoFeita
          titulo='E-mail confirmado'
          texto='Está tudo certo com a sua conta.'
        />
      ) : (
        <div className='mt-44 grid gap-16'>
          <Botao
            disabled={ocupado}
            onClick={() => confirmarEmail(token, () => setConfirmado(true))}
            className='fs-21 rd-17 h-64 w-full gap-16 !font-medium'
          >
            <MailCheck
              aria-hidden='true'
              className='size-26'
            />
            Confirmar meu e-mail
          </Botao>
          <BotaoLink
            to={rotas.confirmarEmail}
            variante='contorno'
            className='fs-18 rd-15 h-56 w-full'
          >
            Pedir um novo link
          </BotaoLink>
        </div>
      )}
    </QuadroPorEmail>
  )
}
