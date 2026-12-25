import { Mail, RotateCw } from 'lucide-react'
import { useState } from 'react'
import { useLinksPorEmail, useUsuario } from '~/modules/autenticacao'
import type { Perfil } from '~/shared/domain/perfil'
import { Botao } from '~/shared/ui'

const botao = 'fs-15.5 rd-12 h-44 gap-8 px-18'

/** Tudo acontece aqui mesmo para o código do convite continuar na tela. */
export function FaltaConfirmarEmail({
  perfil,
  conferindo,
  aoConferirDeNovo,
}: {
  perfil: Perfil
  conferindo: boolean
  aoConferirDeNovo: () => void
}) {
  const { email } = useUsuario(perfil)
  const { pedirConfirmacaoDeEmail, ocupado } = useLinksPorEmail()
  const [enviou, setEnviou] = useState(false)
  const [conferiu, setConferiu] = useState(false)
  const destino = <strong className='text-ink break-words'>{email}</strong>

  return (
    <div className='rd-14 animate-surgir mt-8 grid gap-12 bg-[#fff7e6] px-16 py-14 lg:mr-10'>
      <p
        role='status'
        className='fs-15.5 leading-22'
      >
        {conferiu && !conferindo && (
          <strong className='text-rose mb-4 block'>
            Este e-mail ainda não foi confirmado.
          </strong>
        )}
        {enviou ? (
          <>
            Pedimos um novo link para {destino}. Abra a mensagem, confirme e
            volte aqui. Se ela não chegar em 5 minutos, olhe o spam e peça
            outro.
          </>
        ) : (
          <>
            Enviamos um link para {destino} quando você criou a conta. Abra a
            mensagem, confirme e volte aqui. Se não achar, peça um novo link.
          </>
        )}
      </p>
      <div className='flex flex-wrap gap-10'>
        <Botao
          className={botao}
          disabled={conferindo}
          onClick={() => {
            setConferiu(true)
            aoConferirDeNovo()
          }}
        >
          <RotateCw
            aria-hidden='true'
            className='size-18'
          />
          Já confirmei
        </Botao>
        <Botao
          variante='contorno'
          className={botao}
          disabled={ocupado}
          onClick={() =>
            pedirConfirmacaoDeEmail(email, () => {
              setEnviou(true)
              setConferiu(false)
            })
          }
        >
          <Mail
            aria-hidden='true'
            className='size-18'
          />
          Enviar novo link
        </Botao>
      </div>
    </div>
  )
}
