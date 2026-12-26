import type { ComponentProps } from 'react'
import { Link, type LinkProps } from 'react-router'
import { cx } from '~/shared/lib/cx'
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
  cobreCartao = false,
  className,
  ...props
}: LinkProps & {
  variante?: VarianteBotao
  /** O cartão `relative` em volta inteiro leva ao mesmo lugar que o botão. */
  cobreCartao?: boolean
}) {
  return (
    <Link
      className={classeBotao(
        variante,
        cx(
          className as string,
          // Encolher ao toque prenderia a área clicável ao botão, e o clique fora dele se perderia.
          cobreCartao && 'after:absolute after:inset-0 active:!scale-none',
        ),
      )}
      {...props}
    />
  )
}
