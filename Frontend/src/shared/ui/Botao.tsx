import type { ComponentProps } from 'react'
import { Link, type LinkProps } from 'react-router'
import { type VarianteBotao, classeBotao } from './classeBotao'

export function Botao({
  variante = 'primario',
  className,
  type = 'button',
  ...props
}: ComponentProps<'button'> & { variante?: VarianteBotao }) {
  return (
    <button
      type={type}
      className={classeBotao(variante, className)}
      {...props}
    />
  )
}

export function BotaoLink({
  variante = 'primario',
  className,
  ...props
}: LinkProps & { variante?: VarianteBotao }) {
  return (
    <Link
      className={classeBotao(variante, className as string)}
      {...props}
    />
  )
}
