import type { Erros } from '../../domain/validacao'

export function AceiteDosTermos({
  erros,
  avisar,
}: {
  erros: Erros
  avisar: (mensagem: string, desfazer?: (() => void) | undefined) => void
}) {
  return (
    <div className='mt-21 flex items-start gap-15'>
      <input
        id='termos'
        name='termos'
        type='checkbox'
        aria-invalid={Boolean(erros.termos)}
        aria-describedby={erros.termos ? 'termos-erro' : undefined}
        className='accent-primary size-27 shrink-0'
      />
      <div className='fs-17 leading-23.5'>
        <label htmlFor='termos'>Eu li e concordo com os </label>
        <a
          href={`#termos`}
          onClick={(e) => {
            e.preventDefault()
            avisar('A página de Termos de Uso entra com o conteúdo jurídico.')
          }}
          className='text-primary underline underline-offset-2'
        >
          Termos de Uso
        </a>{' '}
        e a{' '}
        <a
          href='#privacidade'
          onClick={(e) => {
            e.preventDefault()
            avisar('A Política de Privacidade entra com o conteúdo jurídico.')
          }}
          className='text-primary underline underline-offset-2'
        >
          Política de Privacidade
        </a>{' '}
        <br className='hidden lg:block' />
        do ConectaTEA.
        {erros.termos && (
          <p
            id='termos-erro'
            role='alert'
            className='fs-14.5 text-rose'
          >
            {erros.termos}
          </p>
        )}
      </div>
    </div>
  )
}
