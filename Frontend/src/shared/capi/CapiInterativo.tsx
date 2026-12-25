import { Heart } from 'lucide-react'
import { useEffect, useState } from 'react'
import { cx } from '~/shared/lib/cx'
import { Capi } from './Capi'
import type { Gesto } from './movimento'

/** Capi que responde ao toque: pula, solta corações e avisa quem o usa. */
export function CapiInterativo({
  gesto,
  rotulo = 'Fazer carinho no Capi',
  aoTocar,
  className,
}: {
  gesto?: Gesto
  rotulo?: string
  aoTocar?: () => void
  className?: string
}) {
  const [toques, setToques] = useState(0)
  const [feliz, setFeliz] = useState(false)
  useEffect(() => {
    if (!toques) return
    const fim = window.setTimeout(() => setFeliz(false), 2000)
    return () => window.clearTimeout(fim)
  }, [toques])

  return (
    <button
      type='button'
      aria-label={rotulo}
      onClick={() => {
        setToques((t) => t + 1)
        setFeliz(true)
        aoTocar?.()
      }}
      className={cx('rd-24 relative block', className)}
    >
      <Capi gesto={feliz ? (toques % 2 ? 'festa' : 'carinho') : gesto} />
      {feliz && (
        <span
          key={toques}
          aria-hidden='true'
        >
          {[18, 46, 74].map((x, i) => (
            <Heart
              key={x}
              className='animate-coracao absolute top-0 size-24 fill-current'
              style={{
                left: `${x}%`,
                color: ['#ff7d95', '#a97bf5', '#35c4b5'][i],
                animationDelay: `${i * 130}ms`,
              }}
            />
          ))}
        </span>
      )}
    </button>
  )
}
