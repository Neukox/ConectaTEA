import { ArrowRight, Mail, MailCheck } from 'lucide-react'
import { useState, type FormEvent } from 'react'
import { Botao } from '~/shared/ui'
import { useLinksPorEmail } from '../../application/useAcesso'
import { erroDeEmail, semErros, type Erros } from '../../domain/validacao'
import { Campo } from './Campo'

/** Pede o e-mail e confirma o envio, sem revelar se a conta existe. */
export function PedirLink({
  aoPedir,
}: {
  aoPedir: (email: string, aoConcluir: () => void) => void
}) {
  const { enviaEmails, ocupado } = useLinksPorEmail()
  const [erros, setErros] = useState<Erros>({})
  const [enviadoPara, setEnviadoPara] = useState('')

  function enviar(e: FormEvent<HTMLFormElement>) {
    e.preventDefault()
    const email = String(new FormData(e.currentTarget).get('email')).trim()
    const novos = { email: erroDeEmail(email) }
    setErros(novos)
    if (semErros(novos)) aoPedir(email, () => setEnviadoPara(email))
  }

  return (
    <>
      {enviadoPara ? (
        <div
          role='status'
          className='rd-18 animate-surgir mt-44 border border-[#b9ead9] bg-[#effcf7] p-24'
        >
          <p className='fs-19 text-navy flex items-center gap-14 font-bold'>
            <MailCheck
              aria-hidden='true'
              className='text-teal-strong size-30'
            />
            Confira a sua caixa de entrada
          </p>
          <p className='fs-17 mt-10 leading-25 break-words'>
            Se houver uma conta com{' '}
            <strong className='text-ink'>{enviadoPara}</strong>, as instruções
            chegam em alguns minutos.
            {!enviaEmails && ' Nesta demonstração nenhum e-mail é enviado.'}
          </p>
          <button
            type='button'
            onClick={() => setEnviadoPara('')}
            className='fs-17 text-primary mt-6 min-h-44 rounded-md font-semibold hover:underline'
          >
            Usar outro e-mail
          </button>
        </div>
      ) : (
        <form
          onSubmit={enviar}
          noValidate
          className='mt-34 lg:mt-49'
        >
          <Campo
            id='email'
            name='email'
            type='email'
            rotulo='E-mail'
            icone={Mail}
            autoComplete='email'
            placeholder='Digite o e-mail da sua conta'
            erro={erros.email}
            rotuloClassName='fs-20.75 mb-12 leading-28'
            inputClassName='fs-19.75 rd-17 h-66 pl-75 !border-[#b9cdf3]'
            iconeClassName='size-34 left-21'
          />
          <Botao
            type='submit'
            disabled={ocupado}
            className='group fs-24 rd-19 mt-35 h-75 w-full gap-19 !font-medium'
          >
            Enviar instruções
            <ArrowRight
              aria-hidden='true'
              className='size-28 transition-transform group-hover:translate-x-4'
            />
          </Botao>
        </form>
      )}
    </>
  )
}
