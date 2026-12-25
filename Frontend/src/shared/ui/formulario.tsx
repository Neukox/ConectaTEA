import {
  useId,
  type ComponentProps,
  type FormEvent,
  type ReactNode,
} from 'react'
import { cx } from '~/shared/lib/cx'
import { Botao } from '~/shared/ui'

export const campo =
  'fs-16.5 rd-13 mt-5 block w-full border border-[#c3cfec] bg-white px-14 text-ink transition-colors hover:border-[#8fb0ec]'

export function Rotulado({
  rotulo,
  children,
}: {
  rotulo: string
  children: (id: string) => ReactNode
}) {
  const id = useId()
  return (
    <div>
      <label
        htmlFor={id}
        className='fs-15.5 text-navy font-semibold'
      >
        {rotulo}
      </label>
      {children(id)}
    </div>
  )
}

export function Entrada({
  rotulo,
  className,
  ...props
}: ComponentProps<'input'> & { rotulo: string }) {
  return (
    <Rotulado rotulo={rotulo}>
      {(id) => (
        <input
          id={id}
          className={cx(campo, 'h-52', className)}
          {...props}
        />
      )}
    </Rotulado>
  )
}

export function Escolha({
  rotulo,
  children,
  ...props
}: ComponentProps<'select'> & { rotulo: string }) {
  return (
    <Rotulado rotulo={rotulo}>
      {(id) => (
        <select
          id={id}
          className={cx(campo, 'h-52')}
          {...props}
        >
          {children}
        </select>
      )}
    </Rotulado>
  )
}

export function TextoLongo({
  rotulo,
  ...props
}: ComponentProps<'textarea'> & { rotulo: string }) {
  return (
    <Rotulado rotulo={rotulo}>
      {(id) => (
        <textarea
          id={id}
          rows={4}
          className={cx(campo, 'py-12 leading-23')}
          {...props}
        />
      )}
    </Rotulado>
  )
}

/** Entrega os campos preenchidos pelo `name`, sem precisar de um estado para cada um. */
export function Formulario({
  id,
  aoEnviar,
  children,
}: {
  id: string
  aoEnviar: (dados: Record<string, string>) => void
  children: ReactNode
}) {
  return (
    <form
      id={id}
      className='grid gap-14 pt-4'
      onSubmit={(e: FormEvent<HTMLFormElement>) => {
        e.preventDefault()
        aoEnviar(
          Object.fromEntries(new FormData(e.currentTarget)) as Record<
            string,
            string
          >,
        )
      }}
    >
      {children}
    </form>
  )
}

export const Salvar = ({
  form,
  children,
}: {
  form: string
  children: ReactNode
}) => (
  <Botao
    type='submit'
    form={form}
    className='fs-17 rd-15 h-54 w-full'
  >
    {children}
  </Botao>
)
