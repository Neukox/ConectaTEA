import { Link as LinkIcone, QrCode } from 'lucide-react'
import type { KeyboardEvent } from 'react'
import { cx } from '~/shared/lib/cx'

/** Abas entre digitar o código e escanear o QR Code. */
export function FormaDeVinculo({
  className,
  aba,
  aoMudar,
}: {
  className?: string
  aba: 'codigo' | 'qr'
  aoMudar: (aba: 'codigo' | 'qr') => void
}) {
  function setas(e: KeyboardEvent) {
    if (e.key !== 'ArrowLeft' && e.key !== 'ArrowRight') return
    const nova = aba === 'codigo' ? 'qr' : 'codigo'
    aoMudar(nova)
    document.getElementById(`aba-${nova}`)?.focus()
  }

  return (
    <div
      role='tablist'
      aria-label='Forma de vínculo'
      className={cx('flex', className)}
      onKeyDown={setas}
    >
      {(
        [
          ['codigo', 'Código de vínculo', LinkIcone],
          ['qr', 'QR Code', QrCode],
        ] as const
      ).map(([id, rotulo, Icon]) => (
        <button
          key={id}
          id={`aba-${id}`}
          type='button'
          role='tab'
          aria-selected={aba === id}
          aria-controls={`painel-${id}`}
          tabIndex={aba === id ? 0 : -1}
          onClick={() => aoMudar(id)}
          className={cx(
            'fs-16 lg:fs-18.5 flex h-56 flex-1 items-center justify-center gap-8 border-b-4 whitespace-nowrap transition-colors lg:gap-17',
            aba === id
              ? 'border-primary text-navy [&_svg]:text-primary font-semibold'
              : 'text-ink border-[#eef2fb] hover:bg-[#f7fbff]',
          )}
        >
          <Icon
            aria-hidden='true'
            className='size-22 lg:size-28'
          />
          {rotulo}
        </button>
      ))}
    </div>
  )
}
