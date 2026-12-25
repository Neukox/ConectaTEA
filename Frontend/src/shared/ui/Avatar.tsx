import { cx } from '~/shared/lib/cx'

export function Avatar({
  src,
  nome = '',
  className = 'size-52',
}: {
  src: string
  /** Vazio quando o nome já aparece em texto ao lado. */
  nome?: string
  className?: string
}) {
  return (
    <img
      src={src}
      alt={nome}
      decoding='async'
      className={cx('shrink-0 rounded-full object-cover', className)}
    />
  )
}
