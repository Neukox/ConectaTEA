import { CircleCheck, Eye, EyeOff } from 'lucide-react'
import { useState, type ComponentProps } from 'react'
import { cx } from '~/shared/lib/cx'
import type { Icone } from '~/shared/ui'

/** Campo de texto com ícone, mensagem de erro e botão de mostrar senha. */
export function Campo({
  rotulo,
  icone: Icon,
  erro,
  certo = false,
  className,
  rotuloClassName,
  inputClassName,
  iconeClassName = 'size-27 left-22',
  type = 'text',
  id,
  ...props
}: Omit<ComponentProps<'input'>, 'id'> & {
  id: string
  rotulo: string
  icone: Icone
  erro?: string
  /** Mostra um visto quando o que foi digitado já está certo. */
  certo?: boolean
  rotuloClassName?: string
  iconeClassName?: string
  inputClassName?: string
}) {
  const [visivel, setVisivel] = useState(false)
  const senha = type === 'password'
  return (
    <div className={className}>
      <label
        htmlFor={id}
        className={cx('text-navy block font-semibold', rotuloClassName)}
      >
        {rotulo}
      </label>
      <span className={cx('relative block', erro && 'animate-negar')}>
        <Icon
          strokeWidth={1.9}
          className={cx(
            'pointer-events-none absolute top-1/2 -translate-y-1/2 text-[#5159a5]',
            iconeClassName,
          )}
        />
        <input
          id={id}
          type={senha && visivel ? 'text' : type}
          aria-invalid={Boolean(erro)}
          aria-describedby={erro ? `${id}-erro` : undefined}
          className={cx(
            'text-ink w-full border bg-white transition-colors',
            erro ? 'border-rose' : 'border-[#cfd6ec] hover:border-[#9db4e6]',
            senha && 'pr-56',
            inputClassName,
          )}
          {...props}
        />
        {certo && !senha && (
          <CircleCheck
            aria-hidden='true'
            className='animate-confirmar absolute top-1/2 right-16 -mt-13 size-26 text-[#0b8a7f]'
          />
        )}
        {senha && (
          <button
            type='button'
            aria-pressed={visivel}
            aria-label={visivel ? 'Ocultar senha' : 'Mostrar senha'}
            onClick={() => setVisivel((v) => !v)}
            className='hover:text-primary absolute top-1/2 right-8 grid size-44 -translate-y-1/2 place-items-center rounded-full text-[#4a52a3]'
          >
            {visivel ? (
              <EyeOff
                aria-hidden='true'
                className='size-26'
              />
            ) : (
              <Eye
                aria-hidden='true'
                className='size-26'
              />
            )}
          </button>
        )}
      </span>
      {erro && (
        <p
          id={`${id}-erro`}
          role='alert'
          className='fs-14.5 text-rose mt-5'
        >
          {erro}
        </p>
      )}
    </div>
  )
}
