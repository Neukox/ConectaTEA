import type { Convite } from '../../domain/convite'
import { Passo } from './Passo'

export function Consentimento({
  className,
  autorizo,
  aoAutorizar,
  tentou,
  convite,
}: {
  className?: string
  autorizo: boolean
  aoAutorizar: (valor: boolean) => void
  tentou: boolean
  convite: Convite | undefined
}) {
  const crianca = convite?.crianca.nome ?? 'esta criança'
  return (
    <div className={className}>
      <Passo
        numero={3}
        titulo='Autorização e consentimento'
      >
        <label className='rd-16 border-line has-focus-visible:outline-primary mt-20 flex items-center gap-17 border bg-[linear-gradient(100deg,#f5f6fd,#f2f5fe)] px-16 py-11 has-focus-visible:outline-3 max-lg:-ml-52 lg:mt-8 lg:h-82'>
          <input
            type='checkbox'
            checked={autorizo}
            onChange={(e) => aoAutorizar(e.target.checked)}
            aria-invalid={tentou && !autorizo}
            className='rd-7 accent-primary size-26 shrink-0 outline-none lg:-mt-16'
          />
          <span className='fs-14.75 leading-19.75'>
            {convite?.papel === 'profissional' ? (
              <>
                Eu acompanho{' '}
                <strong className='text-ink font-semibold'>{crianca}</strong>{' '}
                como profissional e me comprometo a usar as informações só para
                o cuidado da criança, conforme a Lei Geral de Proteção de Dados
                (LGPD).
              </>
            ) : convite?.papel === 'responsavel' ? (
              <>
                Eu faço parte do cuidado de{' '}
                <strong className='text-ink font-semibold'>{crianca}</strong> e
                autorizo o vínculo à minha conta no{' '}
                <strong className='text-ink font-semibold'>ConectaTEA</strong>,
                conforme a Lei Geral de Proteção de Dados (LGPD).
              </>
            ) : (
              <>
                Eu declaro ser o responsável legal por{' '}
                <strong className='text-ink font-semibold'>{crianca}</strong> e
                autorizo o vínculo desta criança à minha conta{' '}
                <br className='hidden lg:block' />
                no{' '}
                <strong className='text-ink font-semibold'>ConectaTEA</strong>,
                permitindo o acesso às informações compartilhadas pelo
                profissional responsável, <br className='hidden lg:block' />
                conforme a Lei Geral de Proteção de Dados (LGPD).
              </>
            )}
          </span>
        </label>
        {tentou && !autorizo && (
          <p
            role='alert'
            className='fs-15 text-rose mt-8'
          >
            Marque a autorização para confirmar o vínculo.
          </p>
        )}
      </Passo>
    </div>
  )
}
