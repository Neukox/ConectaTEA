import { cx } from '~/shared/lib/cx'

export function Interruptor({
  ligado,
  aoMudar,
  rotulo,
  className = 'h-26 w-48',
}: {
  ligado: boolean
  aoMudar: (ligado: boolean) => void
  rotulo: string
  className?: string
}) {
  return (
    <button
      type='button'
      role='switch'
      aria-checked={ligado}
      aria-label={rotulo}
      onClick={() => aoMudar(!ligado)}
      className={cx(
        'relative shrink-0 rounded-full transition-colors duration-200',
        ligado ? 'bg-primary' : 'bg-[#8c96c4]',
        className,
      )}
    >
      <span
        className={cx(
          'shadow-card absolute top-[8%] aspect-square h-[84%] rounded-full bg-white transition-[left] duration-200',
          ligado ? 'right-[5%] left-auto' : 'left-[4%]',
        )}
      />
    </button>
  )
}
