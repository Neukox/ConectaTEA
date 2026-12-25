import logo from '~/assets/brand/logo.webp'
import { cx } from '~/shared/lib/cx'

export function Marca({
  className,
  simboloClassName = 'size-62',
  textoClassName = 'fs-33',
}: {
  className?: string
  simboloClassName?: string
  textoClassName?: string
}) {
  return (
    <span className={cx('inline-flex items-center font-extrabold', className)}>
      <img
        src={logo}
        alt=''
        className={cx('shrink-0 object-contain', simboloClassName)}
      />
      <span
        className={cx(
          'text-navy leading-none tracking-[-0.025em]',
          textoClassName,
        )}
      >
        Conecta<span className='text-[#12b5b3]'>TEA</span>
      </span>
    </span>
  )
}
